import React, { useCallback, useEffect, useState } from 'react';
import {
  TouchableOpacity,
  View,
  SafeAreaView,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
} from 'react-native';
import { styles } from './styles';
import {
  ButtonRole,
  Color,
  CountInt,
  FontSizes,
  Fonts,
  InputMode,
  SkillLevelRange,
  Spacing,
  UnitOfTime,
} from '@constants/common';
import { Buttons, Labels } from '@constants/labels';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import OnboardingFooter from '@components/Footer/Onboarding';
import ToggleSwitch from '@components/ToggleSwitch';
import DateMonthComponent from '../components/DateMonthComponent';
import { CreateGameTypeData } from '../../../data/createGameData';
import { goBack, navigate } from '@utils/navUtils';
import { KeyboardPersistTapsEnum, NewGame, NewGroup } from '@enums/ENUM';
import { CREATE_NEW_GAME, NEW_GAME_COURT } from '@constants/screens';
import SkillRatingsFilter from '@components/Filters/SkillRatingsFilter';
import Input from '@components/TextInput';
import useCreateNewGame from '@redux/hooks/useCreateNewGame';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { SelectedValueProps } from '@screens/CreateGroup/types';
import SectionBlock from '@screens/CreateGroup/components/SectionBlock';
import { useTranslation } from 'react-i18next';
import TimePicker from '@components/TimePicker';
import { isiOS } from '@constants/platform';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { fetchGameDictionaryInfo } from '@redux/reducers/createGroupSlice';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useFocusEffect } from '@react-navigation/native';
import { DateData } from 'react-native-calendars';
import moment from 'moment';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';

const MILLISECONDS_PER_HOUR = 60 * 60 * 1000;

const wheelProps = {
  wheelHeight: 90,
  itemHeight: 32,
};

const CreateNewGame = ({ route }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isEdit, isBackPress } = route?.params;
  const [selectedDate, setSelectedDate] = useState<DateData>();
  const [startTimeValue, setStartTimeValue] = useState(
    moment().diff(moment().startOf(UnitOfTime.day)),
  );
  const [endTimeValue, setEndTimeValue] = useState(
    moment().diff(moment().startOf(UnitOfTime.day)),
  );
  const [selectedUnlimited, setSelectedUnlimited] = useState(false);
  const [numberOfPlayers, setNumberOfPlayers] = useState('');
  const [description, setDescription] = useState('');
  const { loading, sendNewGameDetails, gameFormatInfo, gamePlayerInfo } =
    useCreateNewGame();
  const [skillLevel, setSkillLevel] = useState<{ min?: string; max?: string }>({
    min: '',
    max: '',
  });

  const { userData } = useGetUserDetails();
  const { players_type, game_format } = userData || {};

  const gameTypeData = CreateGameTypeData ? CreateGameTypeData : [];
  const [data, setData] = useState(gameTypeData);
  const [createGameData, setCreateGameData] = useState(gameFormatInfo);
  const [createPlayerData, setGamePlayerData] = useState(gamePlayerInfo);
  const [gameType, setGameType] = useState<string>('');
  const [playerType, setPlayerType] = useState<number>(0);
  const [gameFormats, setGameFormats] = useState<number>(0);

  const [selectedGameFormat, setSelectedGameFormat] = useState<number[]>([]);
  const [isDuprConnectionReq, setIsDuprConnectionReq] = useState(false);
  const [isResultSubmitToDupr, setIsResultSubmitToDupr] = useState(false);
  const [selectedTimezone, setSelectedTimezone] = useState('');
  const [SkillLevelRangeData, setRatingRangeData] = useState(
    JSON.parse(JSON.stringify(SkillLevelRange)),
  );
  const userProps = useUserTrackingProps();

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
        setSelectedUnlimited(false);
        setSelectedGameFormat([]);
        setIsDuprConnectionReq(false);
        setIsResultSubmitToDupr(false);
        setSelectedTimezone('');
        setRatingRangeData(JSON.parse(JSON.stringify(SkillLevelRange)));
      }
    }, [isBackPress]),
  );

  useEffect(() => {
    dispatch(fetchGameDictionaryInfo());
  }, []);

  useEffect(() => {
    if (players_type) {
      setGamePlayerData(prevData =>
        prevData.map(item => ({
          ...item,
          content: item.content.map(subItem =>
            subItem.id === players_type
              ? { ...subItem, isSelected: true }
              : subItem,
          ),
        })),
      );
      setPlayerType(players_type);
    }
  }, [players_type]);

  useEffect(() => {
    if (game_format) {
      setCreateGameData(prevData =>
        prevData.map(item => ({
          ...item,
          content: item.content.map(subItem =>
            subItem.id === game_format
              ? { ...subItem, isSelected: true }
              : subItem,
          ),
        })),
      );
      setGameFormats(game_format);
    }
  }, [game_format]);

  const { t } = useTranslation();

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
      skillLevel?.min &&
      skillLevel?.max &&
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

  const onNextPress = () => {
    const maxPlayers = selectedUnlimited ? 0 : parseInt(numberOfPlayers, 10);
    const is_private = gameType === NewGroup.PUBLIC ? false : true;

    const day = selectedDate?.day
      ? String(selectedDate?.day).padStart(2, '0')
      : '00';
    const month = selectedDate?.month
      ? String(selectedDate?.month).padStart(2, '0')
      : '00';
    const hours = Math.floor(startTimeValue / MILLISECONDS_PER_HOUR)
      .toString()
      .padStart(2, '0');
    const minutes = Math.floor((startTimeValue % MILLISECONDS_PER_HOUR) / 60000)
      .toString()
      .padStart(2, '0');

    const endHours = Math.floor(endTimeValue / MILLISECONDS_PER_HOUR)
      .toString()
      .padStart(2, '0');
    const endMinutes = Math.floor(
      (endTimeValue % MILLISECONDS_PER_HOUR) / 60000,
    )
      .toString()
      .padStart(2, '0');

    const startDateTimeString = `${selectedDate?.year}-${month}-${day}T${hours}:${minutes}:00Z`;
    const endDateTimeString = `${selectedDate?.year}-${month}-${day}T${endHours}:${endMinutes}:00Z`;

    const gameData = {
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
    navigate(NEW_GAME_COURT, { gameData: gameData, fromForm: true });
    amplitudeTrackEvent(amplitudeEvents.CREATE_GAME, userProps, {
      screenName: CREATE_NEW_GAME,
    });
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
                <View style={styles.selectSubView}>
                  <Text
                    content={'Labels.availability.Start_Time'}
                    style={[
                      globalStyles.header2,
                      { marginBottom: Spacing.medium2 },
                    ]}
                  />
                  <TimePicker
                    value={startTimeValue}
                    wheelProps={wheelProps}
                    textStyle={styles.textStyle}
                    onChange={newValue => setStartTimeValue(newValue)}
                  />
                </View>
                <View style={[styles.selectSubView, styles.margin30]}>
                  <Text
                    content={'Labels.availability.End_Time'}
                    style={[
                      globalStyles.header2,
                      { marginBottom: Spacing.medium2 },
                    ]}
                  />

                  <TimePicker
                    value={endTimeValue}
                    wheelProps={wheelProps}
                    textStyle={styles.textStyle}
                    onChange={newValue => setEndTimeValue(newValue)}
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
                  onPress={() => setSelectedUnlimited(!selectedUnlimited)}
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
                    content={'Buttons.UNLIMITED'}
                    style={styles.optionText}
                  />
                </TouchableOpacity>

                <TextInput
                  style={styles.maxPlayerInput}
                  placeholder={t('Placeholders.PLACEHOLDER_ZERO')}
                  placeholderTextColor={Color.dimGray}
                  keyboardType={InputMode.numeric}
                  value={numberOfPlayers}
                  editable={!selectedUnlimited}
                  onChangeText={val => setNumberOfPlayers(val)}
                />
              </View>

              <SkillRatingsFilter
                selectedSkillRating={setSkillLevel}
                ratingListStyle={styles.ratingButtonBg}
                SkillLevelRangeData={SkillLevelRangeData}
                setRatingRangeData={setRatingRangeData}
                isBackPress={isBackPress}
              />

              <View style={styles.toggleContainer}>
                <Text
                  style={styles.normalText}
                  content={'Labels.gameScreen.requireDuprAccount'}
                />
                <ToggleSwitch onChangeToggle={onRequireDuprAccountToggle} />
              </View>
              <View
                style={[styles.toggleContainer, styles.paddingVerticalLarge1]}>
                <Text
                  style={styles.normalText}
                  content={'Labels.gameScreen.allPlayersDuprGame'}
                />
                <ToggleSwitch onChangeToggle={onSubmitReportToDuprToggle} />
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
                onBackPress={() => goBack()}
                onNextPress={() => (isEdit ? goBack() : onNextPress())}
              />
            </View>
          </SafeAreaView>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

export default CreateNewGame;
