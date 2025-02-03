/* eslint-disable complexity */
import React, { useCallback, useEffect, useState } from 'react';
import {
  TouchableOpacity,
  View,
  SafeAreaView,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Alert,
} from 'react-native';
import { styles } from './styles';
import {
  ButtonRole,
  Color,
  CountInt,
  DateFormat,
  FontSizes,
  Fonts,
  InputMode,
  ProMaxLevel,
  ProMinLevel,
  RatingRange,
  SkillLevelRange,
  ToastEnumType,
} from '@constants/common';
import { Buttons, Labels } from '@constants/labels';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import OnboardingFooter from '@components/Footer/Onboarding';
import ToggleSwitch from '@components/ToggleSwitch';
import DateMonthComponent from '../components/DateMonthComponent';
import { CreateGameTypeData } from '../../../data/createGameData';
import { goBack, navigate } from '@utils/navUtils';
import { KeyboardPersistTapsEnum, NewGame, NewGroup, SkillSelectionMode } from '@enums/ENUM';
import { CREATE_NEW_GAME, NEW_GAME_COURT } from '@constants/screens';
import SkillRatingsFilter from '@components/Filters/SkillRatingsFilter';
import Input from '@components/TextInput';
import useCreateNewGame from '@redux/hooks/useCreateNewGame';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { SelectedValueProps } from '@screens/CreateGroup/types';
import SectionBlock from '@screens/CreateGroup/components/SectionBlock';
import { useTranslation } from 'react-i18next';
import { isiOS } from '@constants/platform';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { fetchGameDictionaryInfo } from '@redux/reducers/createGroupSlice';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useFocusEffect } from '@react-navigation/native';
import { DateData } from 'react-native-calendars';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import TimeComponent from '@components/TimeComponent';
import { getDateData } from '@utils/commonUtils';
import { SkillLevelRangeItem } from '@components/Filters/types';
import { CreateGamesParamsProps } from './types';
import { ShowGlobalToast } from '@utils/toastProvider';

const CreateNewGame = ({ route }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isEdit, isBackPress, gameDetails } = route?.params;
  const [selectedDate, setSelectedDate] = useState<DateData>();
  const [startTimeValue, setStartTimeValue] = useState(null);
  const [endTimeValue, setEndTimeValue] = useState(null);

  const [selectedUnlimited, setSelectedUnlimited] = useState(gameDetails?.max_players > 0 ? false: true);
  const [numberOfPlayers, setNumberOfPlayers] = useState('');
  const [description, setDescription] = useState('');
  const { loading, editGameDetails, gameFormatInfo, gamePlayerInfo } =
    useCreateNewGame();
  const [skillLevel, setSkillLevel] = useState<{ min?: string; max?: string }>({
    min: '',
    max: '',
  });

  const [preSelectedSkillLevel, setPreSelectedSkillLevel] = useState<{
    min?: string;
    max?: string;
  }>({
    min: '',
    max: '',
  });

  const { userData } = useGetUserDetails();
  const { players_type, game_format } = userData || {};

  const gameTypeData = CreateGameTypeData ? CreateGameTypeData : [];
  const [data, setData] = useState(JSON.parse(JSON.stringify(gameTypeData)));
  const [createGameData, setCreateGameData] = useState(gameFormatInfo);
  const [createPlayerData, setGamePlayerData] = useState(gamePlayerInfo);
  const [gameType, setGameType] = useState<string>('');
  const [playerType, setPlayerType] = useState<number>(0);
  const [gameFormats, setGameFormats] = useState<number>(0);
  const [isCustomPreSelected, setIsCustom] = useState<boolean>(false);

  const [isDuprConnectionReq, setIsDuprConnectionReq] = useState(false);
  const [isResultSubmitToDupr, setIsResultSubmitToDupr] = useState(false);
  const [SkillLevelRangeData, setRatingRangeData] = useState(
    JSON.parse(JSON.stringify(SkillLevelRange)),
  );
  const userProps = useUserTrackingProps();
  const [selectedTime, setSelectedTime] = useState('');
  const { t } = useTranslation();

  useFocusEffect(
    useCallback(() => {
      if (!isBackPress) {
        const resetData = JSON.parse(JSON.stringify(gameTypeData));
        setData(resetData);
        setCreateGameData(gameFormatInfo);
        setGamePlayerData(gamePlayerInfo);
        setGameType('');
        setPlayerType(0);
        setGameFormats(0);
        setSelectedUnlimited(gameDetails?.max_players > 0 ? false: true);
        setIsDuprConnectionReq(false);
        setIsResultSubmitToDupr(false);
        setRatingRangeData(JSON.parse(JSON.stringify(SkillLevelRange)));
      }
    }, [isBackPress]),
  );

  useEffect(() => {
    dispatch(fetchGameDictionaryInfo());
  }, []);

  useEffect(() => {
    if (players_type && !isEdit) {
      preFillPlayerType(players_type);
      setPlayerType(players_type);
    }
  }, [players_type]);

  const preFillPlayerType = (selectedPlayerType: number) => {
    setGamePlayerData(prevData =>
      prevData.map(item => ({
        ...item,
        content: item.content.map(subItem =>
          subItem.id === selectedPlayerType
            ? { ...subItem, isSelected: true }
            : subItem,
        ),
      })),
    );
  };

  useEffect(() => {
    if (game_format && !isEdit) {
      preFillGameFormat(game_format);
      setGameFormats(game_format);
    }
  }, [game_format]);

  const preFillGameFormat = (selectedGameFormat: number) => {
    setCreateGameData(prevData =>
      prevData.map(item => ({
        ...item,
        content: item.content.map(subItem =>
          subItem.id === selectedGameFormat
            ? { ...subItem, isSelected: true }
            : subItem,
        ),
      })),
    );
  };

  useEffect(() => {
    if (isEdit) {
      if (gameDetails.is_private) {
        data[0].content[1].isSelected = true; // Private
        setGameType(Labels.addCourt.Private);
      } else {
        data[0].content[0].isSelected = true; // Public
        setGameType(Labels.addCourt.Public);
      }
      setData(data);
      preFillGameFormat(gameDetails.game_format_id);
      setGameFormats(gameDetails.game_format_id);
      preFillPlayerType(gameDetails.players_type_id);
      setPlayerType(gameDetails.players_type_id);
      if (gameDetails.start_date) {
        const dateData = getDateData(gameDetails.start_date);
        setSelectedDate(dateData);
       setStartTimeValue(dateData);
      }
      if (gameDetails.end_date) {
        const dateData = getDateData(gameDetails.end_date);
        setEndTimeValue(dateData);
      }
      if (gameDetails.max_players === 0) {
        setSelectedUnlimited(true);
      } else {
        setNumberOfPlayers(gameDetails.max_players.toString());
      }
      setPreSelectedSkillLevel({
        min: gameDetails.skill_min_level,
        max: gameDetails.skill_max_level,
      });
      getSelectedSkillRange(
        gameDetails.skill_min_level,
        gameDetails.skill_max_level,
      );
      setSkillLevel({
        min: gameDetails.skill_min_level,
        max: gameDetails.skill_max_level,
      })
      setIsDuprConnectionReq(gameDetails?.require_dupr_account ?? false);
      setIsResultSubmitToDupr(gameDetails?.require_dupr_submit ?? false);
      setDescription(gameDetails.description);
    }
  }, [isEdit, gameDetails]);

  const getSelectedSkillRange = (
    skill_min_level: number,
    skill_max_level: number,
  ) => {
    let gameLevel = `${skill_min_level.toFixed(1)}-${skill_max_level.toFixed(1)}`;
    if (
      skill_min_level.toString() === ProMinLevel &&
      skill_max_level.toFixed(1) === ProMaxLevel
    ) {
      gameLevel = RatingRange.pro;
    }
    let isCustom = true;
    SkillLevelRangeData.map((skillType: SkillLevelRangeItem) => {
      if (skillType.range === gameLevel) {
        isCustom = false;
        skillType.isSelect = true;
      }
      return skillType;
    });
    setIsCustom(isCustom);
    setRatingRangeData(SkillLevelRangeData);
  };

  const onRequireDuprAccountToggle = (isEnabled: boolean) => {
    setIsDuprConnectionReq(isEnabled);
  };

  const onSubmitReportToDuprToggle = (isEnabled: boolean) => {
    setIsResultSubmitToDupr(isEnabled);
  };

  const hasAllRequiredFields = () => {
    return (
      gameType &&
      selectedDate?.dateString &&
      startTimeValue &&
      playerType &&
      gameFormats &&
      checkMaxPlayer()
    );
  };

  const checkMaxPlayer = () => {
    if (
      selectedUnlimited ||
      (gameFormats == CountInt.count3 &&
        parseInt(numberOfPlayers) >= CountInt.count4) ||
      (gameFormats != CountInt.count3 &&
        parseInt(numberOfPlayers) >= CountInt.count2)
    ) {
      return true;
    } else {
      return false;
    }
  };

  const checkNextButton = () => {
    return hasAllRequiredFields() ? ButtonRole.primary : ButtonRole.default;
  };

  const renderGameType = ({ item, index }: any) => (
    <SectionBlock
      key={index}
      slugIndex={index}
      title={item.title}
      content={item.content}
      dataSource={data}
      setDataSource={setData}
      selectedValue={(val: SelectedValueProps) => setGameType(val.title)}
    />
  );

  const renderPlayersTypes = ({ item, index }) => (
    <SectionBlock
      key={index}
      slugIndex={index}
      title={item.title}
      content={item.content}
      dataSource={createPlayerData}
      setDataSource={setGamePlayerData}
      selectedValue={val => setPlayerType(Number(val?.id))}
    />
  );

  const renderGameFormats = ({ item, index }) => (
    <SectionBlock
      key={index}
      slugIndex={index}
      title={item.title}
      content={item.content}
      dataSource={createGameData}
      setDataSource={setCreateGameData}
      selectedValue={val => setGameFormats(Number(val?.id))}
    />
  );

  const onNextPress = async () => {
    // Check if end time is less than start time
    if (endTimeValue && startTimeValue) {
      let startTime = '';
      let endTime = '';

      if (startTimeValue?.isObjFormat) {
        startTime = `${startTimeValue.hour}:${startTimeValue.minute}`;
      } else {
        startTime = startTimeValue.format(DateFormat.HH_mm);
      }

      if (endTimeValue?.isObjFormat) {
        endTime = `${endTimeValue.hour}:${endTimeValue.minute}`;
      } else {
        endTime = endTimeValue.format(DateFormat.HH_mm);
      }

      const startTimeInMinutes = parseInt(startTime.split(':')[0]) * 60 + parseInt(startTime.split(':')[1]);
      const endTimeInMinutes = parseInt(endTime.split(':')[0]) * 60 + parseInt(endTime.split(':')[1]);

      if (endTimeInMinutes < startTimeInMinutes) {
        Alert.alert(t('Labels.gameScreen.invalidTime'), t('Labels.gameScreen.errorTimes'));
        return;
      }
    }

    const maxPlayers = selectedUnlimited ? 0 : parseInt(numberOfPlayers, 10);
    const is_private = gameType === NewGroup.PUBLIC ? false : true;
    const day = selectedDate?.day
      ? String(selectedDate?.day).padStart(2, '0')
      : '00';
    const month = selectedDate?.month
      ? String(selectedDate?.month).padStart(2, '0')
      : '00';
    
    let startTime = ''
    if(startTimeValue?.isObjFormat){
      startTime = `${startTimeValue.hour}:${startTimeValue.minute}`
    }else{
      startTime = startTimeValue.format(DateFormat.HH_mm)
    } 
    let endTime = ''
    if(endTimeValue?.isObjFormat){
     endTime = `${endTimeValue.hour}:${endTimeValue.minute}`
    }else{
      endTime = endTimeValue.format(DateFormat.HH_mm)
    } 
    const startDateTimeString = `${selectedDate?.year}-${month}-${day}T${startTime}:00Z`;
    const endDateTimeString = `${selectedDate?.year}-${month}-${day}T${endTime}:00Z`;
    
    let gameData: CreateGamesParamsProps = {
      is_private: is_private,
      start_date: startDateTimeString,
      end_date: endDateTimeString,
      players_type: playerType,
      game_format: gameFormats,
      skill_min_level: Number(skillLevel?.min),
      skill_max_level: Number(skillLevel?.max),
      max_players: maxPlayers,
      require_dupr_account: isDuprConnectionReq || false,
      require_dupr_submit: isResultSubmitToDupr || false,
      description: description,
    };

    if (isEdit) {
      gameData.location_id = gameDetails.location_id;
      const res = await editGameDetails(gameDetails.id, gameData);
      if (res) {
        ShowGlobalToast(res.message, ToastEnumType.success);
        goBack();
      }
    } else {
      navigate(NEW_GAME_COURT, { gameData: gameData, fromForm: true });
      amplitudeTrackEvent(amplitudeEvents.CREATE_GAME, userProps, {
        screenName: CREATE_NEW_GAME,
      });
    }
  };

  return (
    <KeyboardAvoidingView
      style={globalStyles.flex1}
      behavior={isiOS ? 'padding' : 'height'}>
      <View style={styles.container}>
        {loading ? (
          <ActivityIndicatorComponent visible={loading} />
        ) : (
          <SafeAreaView style={globalStyles.flex1}>
            <ScrollView
              contentContainerStyle={globalStyles.flexGrow}
              keyboardShouldPersistTaps={KeyboardPersistTapsEnum.HANDLED}
              nestedScrollEnabled
              showsVerticalScrollIndicator={false}>
              <Text
                content={isEdit ? Labels.gameScreen.editGame : Buttons.NEW_GAME}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontLarge4}
                style={styles.setLoc}
              />

              {data.map((item, index) =>
                renderGameType({ item, index, type: NewGroup.GROUP_TYPE }),
              )}

              <DateMonthComponent
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
              />

              <View style={styles.selectSubContainer}>
                <View style={styles.timeComponentContainer}>
                  <TimeComponent
                    selectedTime={startTimeValue}
                    setSelectedTime={setStartTimeValue}
                    label={'Labels.availability.Start_Time'}
                  />
                </View>
                <View style={styles.timeComponentContainer}>
                  <TimeComponent
                    selectedTime={endTimeValue}
                    setSelectedTime={setEndTimeValue}
                    label={'Labels.availability.End_Time'}
                  />
                </View>
              </View>

              {createPlayerData?.map((item, index) =>
                renderPlayersTypes({ item, index, type: NewGame.GAMETYPE }),
              )}

              {createGameData?.map((item, index) =>
                renderGameFormats({ item, index, type: NewGroup.GROUP_TYPE }),
              )}

              <View style={styles.maxPlayers}>
                <Text
                  content={'Labels.gameScreen.maxPlayers'}
                  style={styles.sectionBlockTitleText}
                />
                <Text
                  content={'Labels.gameScreen.maxPlayersDesc'}
                  style={styles.smallText}
                />
              </View>

              <View style={styles.row}>
                <TouchableOpacity
                  onPress={() => {
                    setNumberOfPlayers("")
                    setSelectedUnlimited(!selectedUnlimited)
                  }}
                  style={[
                    {
                      backgroundColor: selectedUnlimited
                        ? Color.iris
                        : Color.transparent,
                      borderColor: selectedUnlimited ? Color.iris : Color.white,
                    },
                    styles.optionWrapper,
                  ]}>
                  <Text
                    content={'Labels.calendarFeed.noLimit'}
                    style={styles.optionText}
                  />
                </TouchableOpacity>

                <TextInput
                  style={styles.maxPlayerInput}
                  placeholder={t('Placeholders.PLACEHOLDER_ZERO')}
                  placeholderTextColor={Color.dimGray}
                  keyboardType={InputMode.numeric}
                  value={numberOfPlayers}
                  // editable={!selectedUnlimited}
                  onChangeText={val => {
                    setSelectedUnlimited(false)
                    setNumberOfPlayers(val)}
                  }
                  onFocus={()=>setSelectedUnlimited(false)}
                />
              </View>

              <SkillRatingsFilter
                selectedSkillRating={setSkillLevel}
                ratingListStyle={styles.ratingButtonBg}
                SkillLevelRangeData={SkillLevelRangeData}
                setRatingRangeData={setRatingRangeData}
                isBackPress={isBackPress}
                resetRating={isCustomPreSelected}
                skillLevel={preSelectedSkillLevel}
                selectionMode={SkillSelectionMode.single}
              />

              <View style={styles.toggleContainer}>
                <Text
                  style={styles.normalText}
                  content={'Labels.gameScreen.requireDuprAccount'}
                />
                <ToggleSwitch
                  isToggled={isDuprConnectionReq}
                  onChangeToggle={onRequireDuprAccountToggle} 
                />
              </View>
              <View
                style={[styles.toggleContainer, styles.paddingVerticalLarge1]}>
                <Text
                  style={styles.normalText}
                  content={'Labels.gameScreen.allPlayersDuprGame'}
                />
                <ToggleSwitch 
                  isToggled={isResultSubmitToDupr}
                  onChangeToggle={onSubmitReportToDuprToggle} 
                />
              </View>
              <View style={styles.sectionBlockWrapper}>
                <Input
                  value={description}
                  onChangeText={value => setDescription(value)}
                  placeholder={'Labels.gameScreen.descriptionText'}
                  label={'Labels.gameScreen.description'}
                  style={styles.input}
                  multiline={true}
                />
              </View>
            </ScrollView>
            <View style={styles.footerBg}>
              <OnboardingFooter
                backTitle={'Buttons.CANCEL'}
                nextTitle={isEdit ? 'Buttons.UPDATE' : 'Buttons.NEXT'}
                role={checkNextButton()}
                isNextDisable={!hasAllRequiredFields()}
                onBackPress={goBack}
                onNextPress={onNextPress}
              />
            </View>
          </SafeAreaView>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

export default CreateNewGame;
