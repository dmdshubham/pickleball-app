/* eslint-disable complexity */
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import CustomeDropDown from '@components/CustomeDropDown';
import SkillRatingsFilter from '@components/Filters/SkillRatingsFilter';
import { SkillLevelRangeItem } from '@components/Filters/types';
import OnboardingFooter from '@components/Footer/Onboarding';
import Text from '@components/Text';
import Input from '@components/TextInput';
import TimeComponent from '@components/TimeComponent';
import ToggleSwitch from '@components/ToggleSwitch';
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
import { isiOS } from '@constants/platform';
import { CREATE_NEW_GAME, NEW_GAME_COURT } from '@constants/screens';
import {
  KeyboardPersistTapsEnum,
  NewGame,
  NewGroup,
  SkillSelectionMode,
} from '@enums/ENUM';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useFocusEffect } from '@react-navigation/native';
import useCreateNewGame from '@redux/hooks/useCreateNewGame';
import { fetchGameDictionaryInfo } from '@redux/reducers/createGroupSlice';
import { AppDispatch } from '@redux/store';
import SectionBlock from '@screens/CreateGroup/components/SectionBlock';
import { SelectedValueProps } from '@screens/CreateGroup/types';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import globalStyles from '@styles/globalStyles';
import { getDateData } from '@utils/commonUtils';
import { goBack, navigate } from '@utils/navUtils';
import { ShowGlobalToast } from '@utils/toastProvider';
import React, { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  KeyboardAvoidingView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { DateData } from 'react-native-calendars';
import { useDispatch } from 'react-redux';
import { CreateGameTypeData } from '../../../data/createGameData';
import { maxGameNumber } from '../../../data/DummyDataList';
import DateMonthComponent from '../components/DateMonthComponent';
import { styles } from './styles';
import { CreateGamesParamsProps } from './types';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const CreateNewGame = ({ route }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isEdit, isBackPress, gameDetails } = route?.params;
  const [selectedDate, setSelectedDate] = useState<DateData>();
  const [startTimeValue, setStartTimeValue] = useState(null);
  const [numberOfGames, setNumberOfGames] = useState<string | number>('');

  const [selectedUnlimited, setSelectedUnlimited] = useState(
    gameDetails?.max_players > 0 ? false : true,
  );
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
        setSelectedUnlimited(gameDetails?.max_players > 0 ? false : true);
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
      });
      setIsDuprConnectionReq(gameDetails?.require_dupr_account ?? false);
      setIsResultSubmitToDupr(gameDetails?.require_dupr_submit ?? false);
      setDescription(gameDetails.description);
      setNumberOfGames(gameDetails?.num_of_games);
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
      checkMaxPlayer() &&
      numberOfGames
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
    const maxPlayers = selectedUnlimited ? 0 : parseInt(numberOfPlayers, 10);
    const is_private = gameType === NewGroup.PUBLIC ? false : true;
    const day = selectedDate?.day
      ? String(selectedDate?.day).padStart(2, '0')
      : '00';
    const month = selectedDate?.month
      ? String(selectedDate?.month).padStart(2, '0')
      : '00';

    let startTime = '';
    if (startTimeValue?.isObjFormat) {
      startTime = `${startTimeValue.hour}:${startTimeValue.minute}`;
    } else {
      startTime = startTimeValue.format(DateFormat.HH_mm);
    }
    const startDateTimeString = `${selectedDate?.year}-${month}-${day}T${startTime}:00Z`;

    let gameData: CreateGamesParamsProps = {
      is_private: is_private,
      start_date: startDateTimeString,
      players_type: playerType,
      game_format: gameFormats,
      skill_min_level: Number(skillLevel?.min),
      skill_max_level: Number(skillLevel?.max),
      max_players: maxPlayers,
      require_dupr_account: isDuprConnectionReq || false,
      require_dupr_submit: isResultSubmitToDupr || false,
      description: description,
      num_of_games: numberOfGames,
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
          <CommonSafeAreaView>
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
                  <Text
                    content={'Labels.availability.Start_Time'}
                    style={[styles.sectionBlockTitleText]}
                  />
                  <TimeComponent
                    selectedTime={startTimeValue}
                    setSelectedTime={setStartTimeValue}
                    label={'Labels.availability.Start_Time'}
                  />
                </View>
                <View style={styles.timeComponentContainer}>
                  <Text
                    content={'Labels.gameScreen.numberOfGames'}
                    style={[styles.sectionBlockTitleText]}
                  />

                  <CustomeDropDown
                    data={maxGameNumber}
                    value={numberOfGames}
                    setValue={val => setNumberOfGames(val)}
                    placeholder={t('Labels.scramble.any')}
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
                    setNumberOfPlayers('');
                    setSelectedUnlimited(!selectedUnlimited);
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
                  allowFontScaling={false}
                  style={styles.maxPlayerInput}
                  placeholder={t('Placeholders.PLACEHOLDER_ZERO')}
                  placeholderTextColor={Color.dimGray}
                  keyboardType={InputMode.numeric}
                  value={numberOfPlayers}
                  // editable={!selectedUnlimited}
                  onChangeText={val => {
                    setSelectedUnlimited(false);
                    setNumberOfPlayers(val);
                  }}
                  onFocus={() => setSelectedUnlimited(false)}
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
          </CommonSafeAreaView>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

export default CreateNewGame;
