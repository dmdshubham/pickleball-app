/* eslint-disable complexity */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
} from 'react-native';
import {
  ButtonRole,
  Color,
  CountInt,
  CountString,
  DateFormat,
  Durations,
  FlexDirection,
  FontSizes,
  Fonts,
  Height,
  IconSize,
  InputMode,
  Opacity,
  PAYWALL_OFFERINGS,
  Percentages,
  Spacing,
  Timeout,
  ToastEnumType,
  Width,
} from '@constants/common';
import Text from '@components/Text';
import Input from '@components/TextInput';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack, navigate, pop } from '@utils/navUtils';
import ToggleSwitch from '@components/ToggleSwitch';
import {
  futureYears,
  hoursData,
  minutesData,
  scrambleEndRepeatDummyData,
  scrambleRepeatDummyData,
} from '../../../../data/DummyDataList';
import CustomeDropDown from '@components/CustomeDropDown';
import { useTranslation } from 'react-i18next';
import { GAME_TIER, MY_GAMES } from '@constants/screens';
import CustomBottomSheet from '@components/CustomBottomSheet';
import { createAndPlayStyles } from '@screens/BracketBuilder/styles';
import {
  CrossIcon,
  DeleteTrashIcon,
  FavouriteSelected,
  LimeGreenCrossIcon,
  Location_marker,
  LocBlack,
  ProfileEdit,
} from '@assets/images';
import AddCourt from '@screens/SetStatus/AddCourt';
import { BracketCourtTypeProps } from '@screens/BracketBuilder/types';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import { BracketBuilderEnum, CalendarGameType } from '@enums/ENUM';
import useCreateNewPickupGame from '@redux/hooks/useCreateNewPickupGame';
import moment from 'moment';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import CommonAlertModal from '@components/CommonAlertModal';
import { ScrambleBasicInfoProps } from './types';
import { createStyle } from './styles';
import DateTimeComponent from './components/DateTimeComponent';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import { DATE_FORMATS } from '@constants/formats';
import { ShowGlobalToast } from '@utils/toastProvider';
import { useEditPickupGameDetails } from '@redux/hooks/useEditPickupGameDetails';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import useDeletePickupGame from '@redux/hooks/useDeletePickupGame';
import useDuplicatePickupGame from '@redux/hooks/useDuplicatePickupGame';
import { usePaywall } from '@hooks/usePaywall';
import { createGameInfoStyles } from '@screens/BracketBuilder/GameDetails/styles';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { useTheme } from '@styles/theme/ThemeProvider';
import BlueInfoIcon from '@assets/images/blueInfoIcon';
import AddBirthday from '@screens/PersonalInfo/AddBirthday';
import PluCircleIcon from '@assets/images/plusCircleIcon';
import GameTimeComponent from './components/GameTimeComponent';
import useGetRecentLocation from '@redux/hooks/useGetRecentLocation';
import {
  convertTimezoneToUTCTime,
  isDateFuture,
  isDateValid,
} from '@utils/commonUtils';
import globalStyles from '@styles/globalStyles';
import { isiOS } from '@constants/platform';

const ScrambleBasicInfo: React.FC<ScrambleBasicInfoProps> = ({
  isEdit: propIsEdit,
  gameId: propGameId,
  routeFrom: propRouteFrom,
  bracket_format_id: propBracketFormatId,
}) => {
  const { t } = useTranslation();

  const scrollViewRef = useRef<ScrollView>(null);
  const { theme } = useTheme();
  const styles = createStyle(theme);
  const GameInfoStyles = createGameInfoStyles(theme);
  const route = useRoute();
  const {
    isEdit: routeIsEdit,
    gameId: routeGameId,
    routeFrom: routeRouteFrom,
    bracket_format_id: routeBracketFormatId,
  } = route.params || {};
  const isEdit = propIsEdit ? propIsEdit : routeIsEdit;
  const gameId = propGameId ? propGameId : routeGameId;
  const routeFromName = propRouteFrom ? propRouteFrom : routeRouteFrom;

  const [eventName, setEventName] = useState<string>(
    moment().format(DateFormat.MMM_DD_YYYY),
  );
  const [maxPlayer, setMaxPlayer] = useState<string | number>('');
  const [isPlayOff, setIsPlayOff] = useState(false);
  const [isPrivet, setIsPrivet] = useState(false);
  const [repeatValue, setRepeatValue] = useState<string | number>('');
  const [repeatEndValue, setRepeatEndValue] = useState<string | number>('');
  const [selectedEndRepeatDate, setSelectedEndRepeatDate] =
    useState<string>('');
  const [selectedEndRepeatTime, setSelectedEndRepeatTime] =
    useState<string>('');
  const [selectedStartDate, setSelectedStartDate] = useState<string>('');
  const [selectedStartTime, setSelectedStartTime] = useState<string>('');
  const [allowInvite, setAllowInvite] = useState<boolean>(false);
  const [showLocations, setShowLocations] = useState<boolean>(false);
  const [location, setLocation] = useState<BracketCourtTypeProps>();
  const [openDeleteAlert, setOpenDeleteAlert] = useState<boolean>(false);
  const [openDuplicateAlert, setOpenDuplicateAlert] = useState<boolean>(false);

  // Previous sate
  const [selectedPreviousStartDate, setSelectedPreviousStartDate] =
    useState<string>('');
  const [selectedPreviousStartTime, setSelectedPreviousStartTime] =
    useState<string>('');
  const [repeatPreviousValue, setRepeatPreviousValue] = useState<
    string | number
  >('');
  const [repeatPreviousEndValue, setRepeatPreviousEndValue] = useState<
    string | number
  >('');
  const [selectedPreviousEndRepeatDate, setSelectedPreviousEndRepeatDate] =
    useState<string>('');
  const [age, setAge] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [date, setDate] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [birthdateError, setBirthdateError] = useState<string>('');
  const [isChecked, setIsChecked] = useState(true);
  const [selectedHour, setSelectedHour] = useState(CountString.count6);
  const [selectedMinute, setSelectedMinute] = useState(CountString.count0);
  const [selectedTimezoneId, setSelectedTimezoneId] = useState('');
  const [timezoneIdentifier, setTimezoneIdentifier] = useState('');
  const { sendNewPickupGameDetails, loading } = useCreateNewPickupGame();
  const { recentLocationData, getRecentLocation } = useGetRecentLocation();
  const { error, pickupGameData, getPickupGameData, resetPickupGameDetail } =
    useGetPickupGameDetails();
  const { editGameResponse, resetEditGameDetail, editPickupGame } =
    useEditPickupGameDetails();
  const { deleteGameResponse, deletePickupGameCall } = useDeletePickupGame();
  const { duplicatePickupGameCall } = useDuplicatePickupGame();
  const { triggerPaywall, isSubscribed } = usePaywall();
  const { userData } = useSelector(
    (state: RootState) => state.reducer?.getUserDetails,
  );

  useEffect(() => {
    getRecentLocation();
  }, []);

  const handlePaywall = (
    offeringKey: string,
    onAlreadySubscribed?: () => void,
  ) => {
    triggerPaywall({
      offeringKey,
      onAlreadySubscribed,
    });
  };

  useEffect(() => {
    const today = new Date();
    setDate(today.getDate());
    setMonth(today.getMonth() + 1);
    setYear(today.getFullYear());
  }, []);

  useEffect(() => {
    if (isEdit) {
      getPickupGameData(gameId);
    }
  }, [isEdit]);

  useEffect(() => {
    if (deleteGameResponse || editGameResponse) {
      resetEditGameDetail();
      if (routeFromName === MY_GAMES) {
        goBack();
      } else {
        pop(2);
      }
    }
  }, [deleteGameResponse, editGameResponse]);

  useFocusEffect(
    useCallback(() => {
      if (!isEdit) {
        resetAllTheState();
      }
      return () => {
        // resetPickupGameDetail();
      };
    }, []),
  );

  useEffect(() => {
    if (pickupGameData?.pickup_game && isEdit) {
      setEventName(pickupGameData?.pickup_game?.name);
      setSelectedTimezoneId(pickupGameData?.timezoneId);
      setMaxPlayer(
        pickupGameData?.pickup_game?.max_players == -1
          ? ''
          : pickupGameData?.pickup_game?.max_players,
      );
      setSelectedStartDate(
        moment(pickupGameData?.pickup_game?.date_time_start)
          .local()
          .format(DATE_FORMATS.YYYYMMDD),
      );
      setSelectedPreviousStartDate(
        moment(pickupGameData?.pickup_game?.date_time_start)
          .local()
          .format(DATE_FORMATS.YYYYMMDD),
      );
      setSelectedStartTime(
        moment(pickupGameData?.pickup_game?.date_time_start)
          .local()
          .format(DATE_FORMATS.hmma),
      );
      setSelectedPreviousStartTime(
        moment(pickupGameData?.pickup_game?.date_time_start)
          .local()
          .format(DATE_FORMATS.hmma),
      );
      setRepeatValue(pickupGameData?.pickup_game?.repeated);
      setRepeatPreviousValue(pickupGameData?.pickup_game?.repeated);
      setRepeatEndValue(pickupGameData?.pickup_game?.end_repeated);
      setRepeatPreviousEndValue(pickupGameData?.pickup_game?.end_repeated);
      setSelectedEndRepeatDate(
        pickupGameData?.pickup_game?.end_repeated_time
          ? moment(pickupGameData?.pickup_game?.end_repeated_time)
              .local()
              .format(DATE_FORMATS.YYYYMMDD)
          : '',
      );
      setSelectedPreviousEndRepeatDate(
        pickupGameData?.pickup_game?.end_repeated_time
          ? moment(pickupGameData?.pickup_game?.end_repeated_time)
              .local()
              .format(DATE_FORMATS.YYYYMMDD)
          : '',
      );
      setSelectedEndRepeatTime(
        pickupGameData?.pickup_game?.end_repeated_time
          ? moment(pickupGameData?.pickup_game?.end_repeated_time)
              .local()
              .format(DATE_FORMATS.hmma)
          : '',
      );
      setLocation(
        pickupGameData?.pickup_game?.system_location_id != -1
          ? {
              location_id: pickupGameData?.pickup_game?.system_location_id,
              court_name: pickupGameData?.pickup_game?.location_description,
            }
          : {},
      );
      setIsPlayOff(pickupGameData?.pickup_game?.playoff_format);
      setIsPrivet(pickupGameData?.pickup_game?.set_private);
      setAllowInvite(
        pickupGameData?.pickup_game?.allow_players_to_invite_others,
      );
    }
  }, [pickupGameData]);

  useEffect(() => {
    setRepeatValue(BracketBuilderEnum.REPEAT_NEVER);
    setMaxPlayer(CountInt.count4);
  }, []);

  useEffect(() => {
    if (repeatValue == BracketBuilderEnum.REPEAT_NEVER) {
      setRepeatEndValue(BracketBuilderEnum.REPEAT_NEVER);
    } else if (isEdit) {
      setRepeatEndValue(pickupGameData?.pickup_game?.end_repeated);
    } else {
      // Remove blank option for now as JSON suggest.
      // setRepeatEndValue('');
    }
  }, [repeatValue]);

  const checkNextButton = () =>
    hasAllRequiredFields() ? ButtonRole.primary : ButtonRole.default;

  const hasAllRequiredFields = () => {
    return (
      eventName &&
      selectedDate &&
      selectedStartTime &&
      selectedTimezoneId &&
      repeatValue &&
      repeatEndValue &&
      repeatEndValue &&
      (repeatEndValue !== BracketBuilderEnum.ON_DATE ||
        (selectedEndRepeatDate && selectedEndRepeatTime))
    );
  };

  const onClickNext = async (apiType: string) => {
    const hour = parseInt(selectedHour, CountInt.count10);
    const minute = parseInt(selectedMinute, CountInt.count10);
    const totalSeconds = hour * 3600 + minute * 60;

    if (!isDateValid(selectedDate)) {
      return ShowGlobalToast(
        'Alert.invalidDate',
        ToastEnumType.error,
        Durations.Intermidiate,
        ToastEnumType.modal,
      );
    } else if (!isDateFuture(selectedDate)) {
      return ShowGlobalToast(
        'Alert.validFutureDate',
        ToastEnumType.error,
        Durations.Intermidiate,
        ToastEnumType.modal,
      );
    } else if (!isPrivet && !location?.court_name) {
      return ShowGlobalToast(
        'Labels.toast.scheduledPickupGamesLocationRequire',
        ToastEnumType.error,
        Durations.Intermidiate,
        ToastEnumType.modal,
      );
    }

    let isChangeDateTime = false;
    if (
      selectedPreviousStartDate !== selectedDate ||
      selectedPreviousStartTime !== selectedStartTime ||
      repeatPreviousValue !== repeatValue ||
      repeatPreviousEndValue !== repeatEndValue ||
      selectedPreviousEndRepeatDate !== selectedEndRepeatDate
    ) {
      isChangeDateTime = true;
    }

    const data = {
      name: eventName,
      max_players: maxPlayer != '' ? parseInt(maxPlayer) : -1,
      date_time_start: convertTimezoneToUTCTime(
        selectedDate,
        selectedStartTime,
        timezoneIdentifier,
      ),
      repeated: repeatValue,
      end_repeated: repeatEndValue,
      end_repeated_time: convertTimezoneToUTCTime(
        selectedEndRepeatDate,
        selectedEndRepeatTime,
        timezoneIdentifier,
      ),
      timezone_id: parseInt(selectedTimezoneId),
      system_location_id: location?.location_id ? location?.location_id : -1,
      stop_automation_prior_to_start: totalSeconds,
      set_private: isPrivet,
      location_description: location?.court_name
        ? location?.court_name?.trim()
        : '',
      allow_players_to_invite_others: allowInvite,
      category_id: 1,
    };
    if (apiType === BracketBuilderEnum.NEW_GAME) {
      const response = await sendNewPickupGameDetails(data);
      if (response) {
        navigate(GAME_TIER, {
          name: eventName,
          gameId: response?.data?.results?.pickup_game?.uuid,
        });
      }
    } else {
      const notChangedDateData = {
        category_id: CountInt.count1,
        name: eventName,
        max_players: maxPlayer != '' ? maxPlayer : -1,
        location_description: location?.court_name
          ? location?.court_name?.trim()
          : '',
        system_location_id: location?.location_id ? location?.location_id : -1,
        stop_automation_prior_to_start: totalSeconds,
        playoff_format: isPlayOff,
        set_private: isPrivet,
        allow_players_to_invite_others: allowInvite,
      };

      editPickupGame(isChangeDateTime ? data : notChangedDateData, gameId);
    }
  };

  const resetAllTheState = async () => {
    setEventName(moment().format(DateFormat.MMM_DD_YYYY));
    setMaxPlayer('');
    setIsPlayOff(false);
    setIsPrivet(false);
    setSelectedEndRepeatDate('');
    setSelectedEndRepeatTime('');
    setSelectedStartDate('');
    setSelectedStartTime('');
    setAllowInvite(false);
    setShowLocations(false);
    setLocation({});
  };

  const onPrivetToggle = async (isEnabled: boolean) => {
    if (isSubscribed) {
      setIsPrivet(isEnabled);
    } else {
      handlePaywall(PAYWALL_OFFERINGS.PRIVATE_PICKUP_GAMES);
    }
  };

  const allowPlayerInviteToggle = async (isEnabled: boolean) => {
    if (isSubscribed) {
      setAllowInvite(isEnabled);
    } else {
      handlePaywall(PAYWALL_OFFERINGS.PRIVATE_PICKUP_GAMES);
    }
  };

  const duplicatePickupGame = () => {
    duplicatePickupGameCall(gameId);
    setOpenDuplicateAlert(false);
  };

  const deleteGameCall = () => {
    setOpenDeleteAlert(false);
    deletePickupGameCall(pickupGameData?.pickup_game?.uuid);
  };

  const isFavorite = location?.flags?.includes('favorite');

  const handleRepeatValueChange = async (val: string) => {
    setRepeatValue(val);
    if (val !== 'Never') {
      setTimeout(() => {
        triggerPaywall({
          offeringKey: PAYWALL_OFFERINGS.RECURRING_GAME_DAY,
          onAlreadySubscribed: () => {
            setRepeatValue(val);
          },
          onClose: () => {
            setRepeatValue(BracketBuilderEnum.REPEAT_NEVER);
          },
        });
      }, Timeout.timeout200);
    } else {
      setRepeatValue(val);
    }
  };

  const selectPlayerFun = (val: number) => {
    setMaxPlayer(val);
    if (isSubscribed) {
      return;
    }
    // Admins can go up to 24
    if (userData?.role_permissions?.PBGO_ADMIN) {
      if (val > CountInt.count24) {
        setTimeout(() => {
          triggerPaywall({
            offeringKey: PAYWALL_OFFERINGS.PICKUP_GAMES_MIN_PLAYERS,
            onAlreadySubscribed: () => {
              setMaxPlayer(val);
            },
            onClose: () => {
              setMaxPlayer(CountInt.count24);
            },
          });
        }, Timeout.Timeout700);
      }
      return;
    }
    // Regular non-subscribed users can only go up to 6
    if (val > CountInt.count6) {
      setTimeout(() => {
        triggerPaywall({
          offeringKey: PAYWALL_OFFERINGS.PICKUP_GAMES_MIN_PLAYERS,
          onAlreadySubscribed: () => {
            setMaxPlayer(val);
          },
          onClose: () => {
            setMaxPlayer(CountInt.count6);
          },
        });
      }, Timeout.Timeout700);
    }
  };

  const onChangeDate = (date: string) => {
    setSelectedDate(date);
    if (!isDateFuture(date)) {
      return ShowGlobalToast(
        'Alert.validFutureDate',
        ToastEnumType.error,
        Durations.Intermidiate,
        ToastEnumType.modal,
      );
    } else if (!isDateValid(date)) {
      return ShowGlobalToast(
        'Alert.invalidDate',
        ToastEnumType.error,
        Durations.Intermidiate,
        ToastEnumType.modal,
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ActivityIndicatorComponent visible={loading} />
      <View style={styles.container}>
        <KeyboardAvoidingView
          style={globalStyles.flex1}
          behavior={isiOS ? 'padding' : 'height'}
          keyboardVerticalOffset={isiOS ? Height.height100 : Height.height0}>
          <ScrollView
            ref={scrollViewRef}
            contentContainerStyle={styles.paddingBottomXxxxLarge2}
            showsVerticalScrollIndicator={false}>
            {isEdit ? (
              <View style={styles.notAcceptBtnContainer}>
                {pickupGameData?.is_Delete_enabled ? (
                  <Button
                    rightImageComponent={
                      <DeleteTrashIcon pathFill={theme.colors.primary} />
                    }
                    width={Percentages.percent45}
                    title={Buttons.DELETE + ' '}
                    role={ButtonRole.transparentContainerYellow}
                    onPress={() => setOpenDeleteAlert(true)}
                  />
                ) : null}
              </View>
            ) : null}
            <Text
              content={'Buttons.CREATE_A_GAME'}
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontLarge2}
              style={styles.setLoc}
            />

            <View style={styles.gameInfoView}>
              <BlueInfoIcon color={theme.colors.scheduleTitle} />
              <Text
                content={'Labels.scramble.gameInfoText'}
                fontFamily={Fonts.interRegular}
                fontSize={FontSizes.fontSmall4}
                style={styles.infoText}
              />
            </View>

            <View style={styles.inputContainerStyle}>
              <Input
                value={eventName}
                onChangeText={value => setEventName(value)}
                placeholder={'Labels.scramble.enterEventName'}
                label={'Labels.scramble.eventName'}
                additionalLabel={'*'}
                containerStyle={styles.innerInputStyle}
                inputStyle={styles.inputStyle}
                rightImageComponent={
                  eventName.length > CountInt.count0 ? (
                    <LimeGreenCrossIcon color={Color.greyDim} />
                  ) : null
                }
                handleOnPress={() => setEventName('')}
              />
            </View>

            <View style={[styles.toggleContainer]}>
              <Text
                style={styles.normalText}
                content={'Labels.scramble.setPrivateGame'}
              />
              <ToggleSwitch
                isToggled={isPrivet}
                onChangeToggle={onPrivetToggle}
              />
            </View>

            <View
              style={[
                styles.marginTopLarge1,
                styles.marginBottomMedium1,
                styles.flexRow,
              ]}>
              <Text content={'Labels.scramble.date'} style={[styles.label]} />
              <Text content={'*'} style={[styles.starLabel]} />
            </View>
            <AddBirthday
              fromYourProfile={true}
              allYears={futureYears}
              age={age}
              setAge={setAge}
              setDOB={date => onChangeDate(date)}
              date={date}
              month={month}
              year={year}
              setDate={date => {
                setBirthdateError('');
                setDate(date);
              }}
              setMonth={month => {
                setBirthdateError('');
                setMonth(month);
              }}
              setYear={year => {
                setBirthdateError('');
                setYear(year);
              }}
              isChecked={isChecked}
              setIsChecked={val => setIsChecked(val)}
              editProfile={true}
              error={birthdateError}
              isCheckVisible={false}
            />

            <View style={[styles.marginBottomSmall3, styles.flexRow]}>
              <Text content={'Labels.scramble.time'} style={[styles.label]} />
              <Text content={'*'} style={[styles.starLabel]} />
            </View>

            <GameTimeComponent
              setSelectedTime={setSelectedStartTime}
              selectedTime={selectedStartTime}
              setSelectedTimezoneId={setSelectedTimezoneId}
              selectedTimezoneId={selectedTimezoneId}
              setTimezoneIdentifier={setTimezoneIdentifier}
              maxDate={moment()
                .add(CountInt.count1, CalendarGameType.MONTH)
                .valueOf()}
            />

            <View style={styles.locationMainView}>
              <Text
                fontSize={FontSizes.fontMedium1}
                fontFamily={Fonts.workSansMedium}
                content={'Labels.brackets.location'}
              />
              <TouchableOpacity
                onPress={() => setShowLocations(true)}
                style={styles.addLocationWrapper}>
                {location?.court_name ? (
                  <>
                    {isFavorite ? (
                      <FavouriteSelected
                        height={Spacing.xLarge3}
                        width={Spacing.xLarge3}
                      />
                    ) : (
                      <LocBlack fill={Color.lightGrey} />
                    )}
                  </>
                ) : (
                  <Location_marker
                    width={Spacing.large4}
                    height={Spacing.large4}
                    color={theme.colors.text}
                  />
                )}
                <View style={createAndPlayStyles.valueTextWrapper}>
                  <Text
                    fontFamily={Fonts.interRegular}
                    fontSize={FontSizes.fontMedium1}
                    content={
                      location?.court_name
                        ? location.court_name?.trim()
                        : t('Labels.scramble.addLocation')
                    }
                  />
                </View>
                {location?.court_name && (
                  <TouchableOpacity
                    onPress={() => setShowLocations(true)}
                    style={styles.profileEdit}>
                    <ProfileEdit
                      color={theme.colors.background}
                      size={IconSize.large4}
                    />
                  </TouchableOpacity>
                )}
              </TouchableOpacity>
              {recentLocationData?.last_locations?.length > CountInt.count0 &&
              !location?.court_name ? (
                <>
                  {recentLocationData?.last_locations?.map(i => {
                    return (
                      <TouchableOpacity
                        onPress={() =>
                          setLocation({
                            location_id: i.system_location_id,
                            court_name: i.location_description,
                          })
                        }
                        style={styles.prevLocationView}>
                        <Text
                          fontSize={FontSizes.fontSmall4}
                          fontFamily={Fonts.workSansMedium}
                          content={i?.location_description}
                          style={styles.locationTextDesc}
                        />
                        <PluCircleIcon
                          height={Height.height32}
                          width={Width.width30}
                          color={Color.purpleLogo}
                        />
                      </TouchableOpacity>
                    );
                  })}
                </>
              ) : null}
            </View>
            <Text
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.workSansMedium}
              content={'Labels.scramble.WaitingList'}
              style={createAndPlayStyles.enterTheDetailsText}
            />
            <Text
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.workSansMedium}
              content={'Labels.scramble.StopAutomationPrior'}
              style={styles.marginTopSmall5}
            />

            <View style={styles.automationContainer}>
              <View style={styles.flex1}>
                <Text
                  fontSize={FontSizes.fontMedium1}
                  fontFamily={Fonts.workSansMedium}
                  content={'Labels.scramble.hours'}
                  style={styles.marginBottomMedium1}
                />

                <CustomeDropDown
                  data={hoursData}
                  value={selectedHour}
                  setValue={setSelectedHour}
                  placeholder={t('Labels.scramble.hours')}
                  dropDownStyle={[styles.boxDropdown]}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.placeholderStyle}
                />
              </View>
              <View style={[styles.flex1, styles.marginLeftMedium1]}>
                <Text
                  fontSize={FontSizes.fontMedium1}
                  fontFamily={Fonts.workSansMedium}
                  content={'Labels.scramble.minutes'}
                  style={styles.marginBottomMedium1}
                />
                <CustomeDropDown
                  data={minutesData}
                  value={selectedMinute}
                  setValue={setSelectedMinute}
                  placeholder={t('Labels.scramble.minutes')}
                  dropDownStyle={[styles.boxDropdown]}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.placeholderStyle}
                />
              </View>
            </View>
            <Text
              fontSize={FontSizes.fontSmall4}
              fontFamily={Fonts.interRegular}
              content={'Labels.scramble.StopAutomationPriorDesc'}
              style={styles.stopAutoDescText}
            />

            <View style={[styles.toggleContainer, styles.marginTopLarge]}>
              <Text
                style={styles.normalText}
                content={'Labels.scramble.allowInvitePlayers'}
              />
              <ToggleSwitch
                isToggled={allowInvite}
                onChangeToggle={allowPlayerInviteToggle}
              />
            </View>

            <View style={[styles.inputContainerStyle, styles.marginTopLarge2]}>
              <Input
                value={maxPlayer}
                onChangeText={value => setMaxPlayer(value)}
                placeholder={'Labels.scramble.leaveBlankUnlimited'}
                keyboardType={InputMode.numeric}
                label={'Labels.scramble.maxPlayersOnList'}
                containerStyle={styles.innerInputStyle}
                inputStyle={styles.inputStyle}
                rightImageComponent={
                  maxPlayer.length > CountInt.count0 ? (
                    <LimeGreenCrossIcon color={Color.greyDim} />
                  ) : null
                }
                handleOnPress={() => setMaxPlayer('')}
              />
            </View>

            <Text
              content={'Labels.scramble.repeatGame'}
              style={[styles.label, styles.marginVerticalMedium1]}
            />

            <Text
              content={'Labels.scramble.repeat'}
              style={[
                styles.label,
                styles.marginVerticalMedium1,
                styles.marginLeftLarge2,
              ]}
            />

            <CustomeDropDown
              data={scrambleRepeatDummyData}
              value={repeatValue}
              setValue={handleRepeatValueChange}
              placeholder={t('Labels.scramble.select')}
              dropDownStyle={[styles.dropDownStyle, styles.marginLeftLarge2]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.placeholderStyle}
            />

            {repeatValue === BracketBuilderEnum.REPEAT_NEVER ||
            repeatValue === '' ? null : (
              <>
                <Text
                  content={'Labels.scramble.endRepeat'}
                  style={[
                    styles.label,
                    styles.marginBottomSmall3,
                    styles.marginLeftLarge2,
                  ]}
                />

                <CustomeDropDown
                  data={scrambleEndRepeatDummyData}
                  value={repeatEndValue}
                  setValue={val => setRepeatEndValue(val)}
                  placeholder={t('Labels.scramble.select')}
                  dropDownStyle={[
                    styles.dropDownStyle,
                    styles.marginLeftLarge2,
                  ]}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.placeholderStyle}
                />
              </>
            )}

            {repeatEndValue === BracketBuilderEnum.ON_DATE ? (
              <>
                <Text
                  content={'Labels.scramble.endRepeatDate'}
                  style={[
                    styles.label,
                    styles.marginBottomSmall3,
                    styles.marginLeftLarge2,
                  ]}
                />
                <View style={styles.marginLeftLarge2}>
                  <DateTimeComponent
                    selectedDate={selectedEndRepeatDate}
                    setSelectedDate={setSelectedEndRepeatDate}
                    setSelectedTime={setSelectedEndRepeatTime}
                    selectedTime={selectedEndRepeatTime}
                    dateInputStyle={styles.paddingHMedium1}
                  />
                </View>
              </>
            ) : null}
          </ScrollView>
        </KeyboardAvoidingView>
        <View style={styles.footerBg}>
          <OnboardingFooter
            isNextDisable={!hasAllRequiredFields()}
            style={styles.footerStyle}
            coverFullWidth={true}
            backTitle={'Buttons.CANCEL'}
            nextTitle={isEdit ? 'Buttons.SAVE' : 'Buttons.CONTINUE'}
            role={checkNextButton()}
            onBackPress={() => goBack()}
            onNextPress={() =>
              onClickNext(
                isEdit ? BracketBuilderEnum.EDIT : BracketBuilderEnum.NEW_GAME,
              )
            }
          />
        </View>
      </View>

      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openDeleteAlert}
        setSheetVisible={setOpenDeleteAlert}
        onPressFilledButton={() => setOpenDeleteAlert(false)}
        onPressTransparentButton={() => {
          setOpenDeleteAlert(false);
          setTimeout(() => {
            deleteGameCall();
          }, Timeout.timeout200);
        }}
        filledButtonTitle={'Buttons.NO'}
        transparentButtonTitle="Buttons.YES"
        buttonDirection={FlexDirection.row}
        content="Alert.deleteConfirmation"
        contentStyle={GameInfoStyles.contentTextStyle}
        modalContainerStyle={GameInfoStyles.alertBoxContainer}
        buttonContainerStyle={GameInfoStyles.alertModalButtonWrapper}>
        <Text
          fontSize={FontSizes.fontSmall4}
          fontFamily={Fonts.interRegular}
          content="Alert.deleteDescription"
        />
      </CommonAlertModal>

      <CommonAlertModal
        isSheetVisible={openDuplicateAlert}
        setSheetVisible={setOpenDuplicateAlert}
        content={'Labels.scramble.duplicateGameText'}
        onPressFilledButton={() => duplicatePickupGame()}
        onPressTransparentButton={() => setOpenDuplicateAlert(false)}
        filledButtonTitle={'Buttons.YES'}
        showBlurBackground={true}
      />

      <CustomBottomSheet
        containerStyle={createAndPlayStyles.locationBottomSheet}
        onClose={() => setShowLocations(false)}
        visible={showLocations}>
        <View style={styles.listHeaderContainerStyle}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge2}
            content={'Labels.brackets.selectLocation'}
          />
          <TouchableOpacity
            style={styles.popupHeaderCrossIcon}
            activeOpacity={Opacity.opacity7}
            onPress={() => setShowLocations(false)}>
            <CrossIcon />
          </TouchableOpacity>
        </View>
        <View style={createAndPlayStyles.locationListContainer}>
          <AddCourt
            handleClose={() => setShowLocations(false)}
            onSaveCourts={() => {}}
            singleSelectCourt={val => {
              setLocation(val);
              setShowLocations(false);
            }}
            selectedLocation={[location]}
          />
        </View>
      </CustomBottomSheet>
    </SafeAreaView>
  );
};

export default ScrambleBasicInfo;
