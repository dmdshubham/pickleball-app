/* eslint-disable complexity */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
} from 'react-native';
import {
  ButtonRole,
  Color,
  CountInt,
  CountString,
  DateFormat,
  Durations,
  FontSizes,
  Fonts,
  Height,
  IconSize,
  InputMode,
  Opacity,
  PAYWALL_OFFERINGS,
  Spacing,
  Timeout,
  ToastEnumType,
  Width,
} from '@constants/common';
import Text from '@components/Text';
import Input from '@components/TextInput';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack, navigate, pop, replace } from '@utils/navUtils';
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
import {
  GAME_TIER,
  INVITE_FRIENDS_TAB,
  MANAGE_INVITES,
  EXPLORE_FEED,
  GAME_DETAILS,
} from '@constants/screens';
import CustomBottomSheet from '@components/CustomBottomSheet';
import { createAndPlayStyles } from '@screens/BracketBuilder/styles';
import {
  CrossIcon,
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
import CommonAlertModal from '@components/CommonAlertModal';
import { ScrambleBasicInfoProps } from './types';
import { createStyle } from './styles';
import DateTimeComponent from './components/DateTimeComponent';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import { DATE_FORMATS } from '@constants/formats';
import { ShowGlobalToast } from '@utils/toastProvider';
import { useEditPickupGameDetails } from '@redux/hooks/useEditPickupGameDetails';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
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
  isDateWithin3Months,
} from '@utils/commonUtils';
import globalStyles from '@styles/globalStyles';
import { isiOS } from '@constants/platform';
import { useLookupTimezones } from '@screens/HomeFeed/YourProfile/hooks/useLookupTimezones';
import { Labels } from '@constants/labels';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as screen from '@constants/screens';
import CustomLocation from './components/CustomLocation';
import { getGetInvitedList } from '@screens/BracketBuilder/Invite/ManageInvites/hooks/getGetInvitedList';
import ToggleTab from '@components/ToggleTab';
import { getTierList } from '@screens/BracketBuilder/GameTier/reducers/getTierListSlice';
import { getTierListApi } from '@apis/Services/tiersService';

const ScrambleBasicInfo: React.FC<ScrambleBasicInfoProps> = ({ }) => {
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
    isCopy: routeIsCopy,
    isCopySetting: routeIsCopySetting,
  } = route.params || {};
  const isEdit = routeIsEdit;
  const gameId = routeGameId;
  const routeFromName = routeRouteFrom;
  const isCopy = routeIsCopy;
  const isCopySetting = routeIsCopySetting;

  const [eventName, setEventName] = useState<string>('');
  const [maxPlayer, setMaxPlayer] = useState<string | number>('');
  const [isPrivet, setIsPrivet] = useState(false);
  const [repeatValue, setRepeatValue] = useState<string | number>('');
  const [repeatEndValue, setRepeatEndValue] = useState<string | number>('');
  const [selectedEndRepeatDate, setSelectedEndRepeatDate] =
    useState<string>('');
  const [selectedEndRepeatTime, setSelectedEndRepeatTime] =
    useState<string>('');
  const [selectedStartTime, setSelectedStartTime] = useState<string>('');
  const [allowInvite, setAllowInvite] = useState<boolean>(false);
  const [showLocations, setShowLocations] = useState<boolean>(false);
  const [location, setLocation] = useState<BracketCourtTypeProps>();
  const [previousLocation, setPreviousLocation] =
    useState<BracketCourtTypeProps>();
  const [openDuplicateAlert, setOpenDuplicateAlert] = useState<boolean>(false);
  const [age, setAge] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [date, setDate] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [previousDate, setPreviousDate] = useState('');
  const [previousMonth, setPreviousMonth] = useState('');
  const [previousYear, setPreviousYear] = useState('');
  const [birthdateError, setBirthdateError] = useState<string>('');
  const [isChecked, setIsChecked] = useState(true);
  const [selectedHour, setSelectedHour] = useState(CountString.count1);
  const [selectedMinute, setSelectedMinute] = useState(CountString.count0);
  const [selectedTimezoneId, setSelectedTimezoneId] = useState('');
  const [selectedPreviousTimezoneId, setSelectedPreviousTimezoneId] =
    useState('');
  const [timezoneIdentifier, setTimezoneIdentifier] = useState('');
  const [repeatPreviousValue, setRepeatPreviousValue] = useState<
    string | number
  >('');
  const [repeatPreviousEndValue, setRepeatPreviousEndValue] = useState<
    string | number
  >('');
  const [selectedPreviousEndRepeatDate, setSelectedPreviousEndRepeatDate] =
    useState<string>('');
  const [selectedPreviousStartTime, setSelectedPreviousStartTime] =
    useState<string>('');
  const [selectedPreviousStartDate, setSelectedPreviousStartDate] =
    useState<string>('');
  const { sendNewPickupGameDetails, loading } = useCreateNewPickupGame();
  const { recentLocationData, getRecentLocation } = useGetRecentLocation();
  const { error, pickupGameData, getPickupGameData, resetPickupGameDetail } =
    useGetPickupGameDetails();
  const { editGameResponse, resetEditGameDetail, editPickupGame, editLoading } =
    useEditPickupGameDetails();
  const { duplicatePickupGameCall } = useDuplicatePickupGame();
  const { triggerPaywall, isSubscribed } = usePaywall();
  const { userData } = useSelector(
    (state: RootState) => state.reducer?.getUserDetails,
  );
  const { lookupTimezone, getTimeZones } = useLookupTimezones();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<string>(BracketBuilderEnum.SEARCH);
  const [customLatitude, setCustomLatitude] = useState(CountInt.count0);
  const [customLongitude, setCustomLongitude] = useState(CountInt.count0);
  const [customAddress, setCustomAddress] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    totalCount: totalCountInvite,
    loadInvited,
    clearInvitedData,
    isLoading: isInviteLoading,
  } = getGetInvitedList();

  useEffect(() => {
    getRecentLocation();
    clearInvitedData();
  }, []);

  const handlePaywall = async (
    offeringKey: string,
    onAlreadySubscribed: () => void,
    onClose: () => void,
  ) => {
    const didSubscribe = await triggerPaywall({
      offeringKey,
      onAlreadySubscribed,
      onClose,
    });
  };

  useEffect(() => {
    const today = new Date();
    setDate(today.getDate());
    setMonth(today.getMonth() + 1);
    setYear(today.getFullYear());
  }, []);

  useEffect(() => {
    if (isEdit || isCopy) {
      getPickupGameData(gameId);
    }
  }, [isEdit, isCopy]);

  useEffect(() => {
    loadInvited({
      page: CountInt.count1,
      limit: 1,
      id: 1,
      gameId: gameId,
    });
    if (editGameResponse) {
      resetEditGameDetail();
      // goBack();
    }
  }, [editGameResponse]);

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

  const setDateAndTime = (timezoneId: number, time: string) => {
    setSelectedTimezoneId(String(timezoneId));
    setSelectedPreviousTimezoneId(String(timezoneId));
    const selected = lookupTimezone?.find(item => item?.id == timezoneId);
    if (selected) {
      const convertedTime = moment
        .utc(time)
        .tz(selected.iana_tz_identifier)
        .format(DateFormat.HH_MM_A);
      setSelectedStartTime(convertedTime);
      setSelectedPreviousStartTime(convertedTime);
      const localMoment = moment.utc(time).tz(selected.iana_tz_identifier);
      setDate(localMoment.date());
      setMonth(localMoment.month() + CountInt.count1);
      setYear(localMoment.year());
      setPreviousDate(localMoment.date());
      setPreviousMonth(localMoment.month() + CountInt.count1);
      setPreviousYear(localMoment.year());
    }
  };

  useEffect(() => {
    if (pickupGameData?.pickup_game && (isEdit || isCopy)) {
      setEventName(pickupGameData?.pickup_game?.name);
      setMaxPlayer(
        pickupGameData?.pickup_game?.max_players == -1
          ? ''
          : String(pickupGameData?.pickup_game?.max_players),
      );
      setDateAndTime(
        pickupGameData?.pickup_game?.timezone_id,
        pickupGameData?.pickup_game?.date_time_start,
      );
      if (pickupGameData?.pickup_game?.stop_automation_prior_to_start != null) {
        const totalSeconds =
          pickupGameData?.pickup_game?.stop_automation_prior_to_start;
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);

        setSelectedHour(String(hours));
        setSelectedMinute(String(minutes));
      }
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
      setCustomLatitude(pickupGameData?.pickup_game?.custom_latitude);
      setCustomLongitude(pickupGameData?.pickup_game?.custom_longitude);
      setCustomAddress(pickupGameData?.pickup_game?.custom_address);
      setPreviousLocation(
        pickupGameData?.pickup_game?.system_location_id != CountInt.countMinus1
          ? {
            location_id: pickupGameData?.pickup_game?.system_location_id,
            court_name: pickupGameData?.pickup_game?.location_description,
          }
          : {},
      );
      setIsPrivet(pickupGameData?.pickup_game?.set_private);
      setAllowInvite(
        pickupGameData?.pickup_game?.allow_players_to_invite_others,
      );
    }
  }, [pickupGameData]);

  useEffect(() => {
    setRepeatValue(BracketBuilderEnum.REPEAT_NEVER);
  }, []);

  useEffect(() => {
    if (repeatValue == BracketBuilderEnum.REPEAT_NEVER) {
      setRepeatEndValue(BracketBuilderEnum.REPEAT_NEVER);
    } else if (isEdit || isCopy) {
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
      eventName?.trim() &&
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
    } else if (!isDateWithin3Months(selectedDate)) {
      return ShowGlobalToast(
        'Alert.validFutureDate',
        ToastEnumType.error,
        Durations.Intermidiate,
        ToastEnumType.modal,
      );
    } else if (
      !isPrivet &&
      !location?.court_name &&
      customAddress?.length === CountInt.count0
    ) {
      return ShowGlobalToast(
        'Labels.toast.scheduledPickupGamesLocationRequire',
        ToastEnumType.error,
        Durations.Intermidiate,
        ToastEnumType.modal,
      );
    } else if (maxPlayer === CountString.count0) {
      return ShowGlobalToast(
        'Alert.validMaxPlayer',
        ToastEnumType.error,
        Durations.Intermidiate,
        ToastEnumType.modal,
      );
    }
    // TODO : Remove minimum player validation
    // else if (parseInt(maxPlayer) < CountInt.count4) {
    //   return ShowGlobalToast(
    //     'Alert.minimumPlayersRequired',
    //     ToastEnumType.error,
    //     Durations.Intermidiate,
    //     ToastEnumType.modal,
    //   );
    // }

    let isChangeDateTime = false;
    if (
      previousDate !== date ||
      selectedPreviousTimezoneId !== selectedTimezoneId ||
      previousMonth !== month ||
      previousYear !== year ||
      selectedPreviousStartTime !== selectedStartTime ||
      repeatPreviousValue !== repeatValue ||
      repeatPreviousEndValue !== repeatEndValue ||
      selectedPreviousEndRepeatDate !== selectedEndRepeatDate
    ) {
      isChangeDateTime = true;
    }

    const data = {
      name: eventName,
      max_players: maxPlayer != '' ? parseInt(maxPlayer) : CountInt.countMinus1,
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
      system_location_id: location?.location_id
        ? location?.location_id
        : CountInt.countMinus1,
      stop_automation_prior_to_start: totalSeconds,
      set_private: isPrivet,
      location_description: location?.court_name
        ? location?.court_name?.trim()
        : '',
      allow_players_to_invite_others: allowInvite,
      category_id: CountInt.count1,
      is_copy_player_setting: isCopySetting,
      copy_game_id: gameId ? gameId : '',
      custom_address: customAddress,
      custom_latitude: customLatitude,
      custom_longitude: customLongitude,
    };
    if (apiType === BracketBuilderEnum.NEW_GAME) {
      const response = await sendNewPickupGameDetails(data);
      const params = { gameId: response?.data?.results?.pickup_game?.uuid };
      const tierList = await getTierListApi(params);
      if (response) {
        if (isPrivet) {
          tierList.forEach(item => {
            if (
              [CountInt.count2, CountInt.count3, CountInt.count4].includes(
                item.tier_id,
              ) &&
              item.num_of_groups > CountInt.count0 &&
              item.num_of_members > CountInt.count0
            ) {
              replace(GAME_TIER, {
                name: eventName,
                gameId: response?.data?.results?.pickup_game?.uuid,
                isShowSuccessScreen: true,
              });
            } else {
              replace(screen.BRACKET_INVITE_PLAYERS, {
                initialTab:
                  totalCountInvite > CountInt.count0
                    ? CountInt.count1
                    : CountInt.count3,
                tierId: CountInt.count1,
                heading: Labels.common.tier1,
                gameId: response?.data?.results?.pickup_game?.uuid,
                fromCreateGame: true,
                isPrivet: true,
              });
            }
          });
        } else {
          replace(screen.BRACKET_INVITE_PLAYERS, {
            initialTab:
              totalCountInvite > CountInt.count0
                ? CountInt.count1
                : CountInt.count3,
            tierId: CountInt.count1,
            gameId: response?.data?.results?.pickup_game?.uuid,
            fromCreateGame: true,
          });
        }
      }
    } else {
      const editGameData = {
        uuid: gameId,
        name: eventName,
        max_players:
          maxPlayer != '' ? parseInt(maxPlayer) : CountInt.countMinus1,
        date_time_start: convertTimezoneToUTCTime(
          selectedDate,
          selectedStartTime,
          timezoneIdentifier,
        ),
        timezone_id: parseInt(selectedTimezoneId),
        category_id: CountInt.count1,
        repeated: repeatValue,
        end_repeated: repeatEndValue,
        end_repeated_time: convertTimezoneToUTCTime(
          selectedEndRepeatDate,
          selectedEndRepeatTime,
          timezoneIdentifier,
        ),
        location_description: location?.court_name
          ? location?.court_name?.trim()
          : '',
        stop_automation_prior_to_start: totalSeconds,
        set_private: isPrivet,
        allow_players_to_invite_others: allowInvite,
        custom_address: customAddress,
        custom_latitude: customLatitude,
        custom_longitude: customLongitude,
      };

      const editNoChangeGameData = {
        uuid: gameId,
        name: eventName,
        max_players:
          maxPlayer != '' ? parseInt(maxPlayer) : CountInt.countMinus1,
        category_id: CountInt.count1,
        location_description: location?.court_name
          ? location?.court_name?.trim()
          : '',
        stop_automation_prior_to_start: totalSeconds,
        set_private: isPrivet,
        allow_players_to_invite_others: allowInvite,
        custom_address: customAddress,
        custom_latitude: customLatitude,
        custom_longitude: customLongitude,
      };

      if (location.location_id !== previousLocation.location_id) {
        editNoChangeGameData.system_location_id = location?.location_id
          ? location?.location_id
          : CountInt.countMinus1;
        editGameData.system_location_id = location?.location_id
          ? location?.location_id
          : CountInt.countMinus1;
      }

      const editGameResponse = await editPickupGame(
        isChangeDateTime ? editGameData : editNoChangeGameData,
        gameId,
      );
      const params = {
        gameId: editGameResponse?.payload?.results?.pickup_game?.uuid,
      };
      const tierList = await getTierListApi(params);

      if (editGameResponse) {
        if (routeFromName === GAME_DETAILS) {
          navigate(GAME_DETAILS, {
            gameId: gameId,
            isOrganizer:
              editGameResponse?.payload?.results.organizer?.organizer_uuid ===
              userData?.uuid,
            gameDayId: editGameResponse?.payload?.results?.upcoming_game_days?.[
              CountInt.count0
            ]?.uuid
              ? editGameResponse?.payload?.results?.upcoming_game_days?.[
                CountInt.count0
              ]?.uuid
              : editGameResponse?.payload?.results?.past_game_days?.[
                CountInt.count0
              ]?.uuid,
            categoryId:
              editGameResponse?.payload?.results?.pickup_game?.category_id,
          });
        } else if (routeFromName === screen.BRACKET_INVITE_PLAYERS) {
          if (isPrivet) {
            tierList?.forEach(item => {
              if (
                [CountInt.count2, CountInt.count3, CountInt.count4].includes(
                  item.tier_id,
                ) &&
                item.num_of_groups > CountInt.count0 &&
                item.num_of_members > CountInt.count0
              ) {
                replace(GAME_TIER, {
                  name: eventName,
                  gameId: gameId,
                  isShowSuccessScreen: true,
                });
              } else {
                replace(screen.BRACKET_INVITE_PLAYERS, {
                  initialTab:
                    totalCountInvite > CountInt.count0
                      ? CountInt.count1
                      : CountInt.count3,
                  tierId: CountInt.count1,
                  heading: Labels.common.tier1,
                  gameId: gameId,
                  fromCreateGame: true,
                  isPrivet: true,
                });
              }
            });
          } else {
            replace(screen.BRACKET_INVITE_PLAYERS, {
              initialTab:
                totalCountInvite > CountInt.count0
                  ? CountInt.count1
                  : CountInt.count3,
              tierId: CountInt.count1,
              gameId: gameId,
              fromCreateGame: true,
            });
          }
        } else {
          goBack();
        }
      }
    }
  };

  const onCancelPress = () => {
    if (routeFromName === Labels.exploreScreen.nearByGames) {
      navigate(EXPLORE_FEED, {
        tabName: Labels.exploreScreen.Games,
      });
    } else {
      goBack();
    }
  };

  const resetAllTheState = async () => {
    setEventName('');
    setMaxPlayer('');
    setIsPrivet(false);
    setSelectedEndRepeatDate('');
    setSelectedEndRepeatTime('');
    setSelectedStartTime('');
    setAllowInvite(false);
    setShowLocations(false);
    setLocation({});
  };

  const onPrivetToggle = async (isEnabled: boolean) => {
    if (isSubscribed) {
      setIsPrivet(isEnabled);
    } else {
      const didSubscribe = await triggerPaywall({
        offeringKey: PAYWALL_OFFERINGS.PRIVATE_PICKUP_GAMES,
        onAlreadySubscribed: () => {
          setIsPrivet(isEnabled);
        },
        onClose: () => {
          setIsPrivet(false);
        },
      });
    }
  };

  const allowPlayerInviteToggle = async (isEnabled: boolean) => {
    if (isSubscribed) {
      setAllowInvite(isEnabled);
    } else {
      const didSubscribe = await triggerPaywall({
        offeringKey: PAYWALL_OFFERINGS.PLAYOFFS, // TODO: need to change the offering key, temporary using the existing paywall
        onAlreadySubscribed: () => {
          setAllowInvite(isEnabled);
        },
        onClose: () => {
          setAllowInvite(false);
        },
      });
    }
  };

  const duplicatePickupGame = () => {
    duplicatePickupGameCall(gameId);
    setOpenDuplicateAlert(false);
  };

  const isFavorite = location?.flags?.includes('favorite');

  const handleRepeatValueChange = async (val: string) => {
    if (val !== 'Never' && !isSubscribed) {
      setTimeout(async () => {
        const didSubscribe = await triggerPaywall({
          offeringKey: PAYWALL_OFFERINGS.RECURRING_GAME_DAY,
          onAlreadySubscribed: () => {
            setRepeatValue(val);
            setTimeout(() => {
              scrollViewRef.current?.scrollToEnd({ animated: true });
            }, Timeout.timeout200);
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

  const selectPlayerFun = async (val: string) => {
    setMaxPlayer(val);
    // TODO : Remove maxplayer paywall logic for now
    // if (isSubscribed) {
    //   return;
    // }
    // // Admins can go up to 24
    // if (userData?.role_permissions?.GAME_MAKER_ADMIN) {
    //   if (parseInt(val) > CountInt.count24) {
    //     await triggerPaywall({
    //       offeringKey: PAYWALL_OFFERINGS.PICKUP_GAMES_MIN_PLAYERS,
    //       onAlreadySubscribed: () => {
    //         setMaxPlayer(val);
    //       },
    //       onClose: () => {
    //         setMaxPlayer(CountString.count24);
    //       },
    //     });
    //   }
    //   return;
    // } else {
    //   // Regular non-subscribed users can only go up to 6
    //   if (parseInt(val) > CountInt.count6) {
    //     await triggerPaywall({
    //       offeringKey: PAYWALL_OFFERINGS.PICKUP_GAMES_MIN_PLAYERS,
    //       onAlreadySubscribed: () => {
    //         setMaxPlayer(val);
    //       },
    //       onClose: () => {
    //         setMaxPlayer(CountString.count6);
    //       },
    //     });
    //   }
    // }
  };

  const onChangeDate = (date: string) => {
    setSelectedDate(date);
    // TODO : we have remove alert popup at select and by default first time for now.
    // if (!isDateFuture(date)) {
    //   return ShowGlobalToast(
    //     'Alert.validFutureDate',
    //     ToastEnumType.error,
    //     Durations.Intermidiate,
    //     ToastEnumType.modal,
    //   );
    // } else if (!isDateValid(date)) {
    //   return ShowGlobalToast(
    //     'Alert.invalidDate',
    //     ToastEnumType.error,
    //     Durations.Intermidiate,
    //     ToastEnumType.modal,
    //   );
    // }
  };

  return (
    <CommonSafeAreaView>
      <ActivityIndicatorComponent visible={loading || editLoading} />
      <View style={styles.container}>
        <KeyboardAvoidingView
          style={globalStyles.flex1}
          behavior={isiOS ? 'padding' : 'height'}
          keyboardVerticalOffset={isiOS ? Height.height100 : Height.height0}>
          <ScrollView
            ref={scrollViewRef}
            contentContainerStyle={styles.paddingBottomXxxxLarge2}
            showsVerticalScrollIndicator={false}>
            <Text
              content={isEdit ? 'Buttons.EDIT_GAME' : 'Buttons.CREATE_A_GAME'}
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
                onChangeText={value => setEventName(value.trimStart())}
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

            <Text content={'Labels.scramble.gameType'} style={[styles.label]} />

            <ToggleTab
              leftLabel="Labels.brackets.privateGame"
              rightLabel="Labels.brackets.publicGame"
              isLeftSelected={isPrivet}
              onChange={setIsPrivet}
            />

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
                        : customAddress
                          ? customAddress
                          : t('Labels.scramble.addLocation')
                    }
                  />
                </View>
                {(location?.court_name || customAddress) && (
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
                !location?.court_name &&
                customAddress?.length === CountInt.count0 ? (
                <>
                  {recentLocationData?.last_locations?.map(i => {
                    return (
                      <TouchableOpacity
                        onPress={() => {
                          if (i.system_location_id !== -1) {
                            setLocation({
                              location_id: i.system_location_id,
                              court_name: i.location_description,
                            });
                          } else {
                            if (
                              i.custom_latitude != 0 &&
                              i.custom_longitude != 0
                            ) {
                              setCustomLatitude(i.custom_latitude);
                              setCustomLongitude(i.custom_longitude);
                            }
                            setCustomAddress(i.location_description);
                          }
                        }}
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
            {/* Removed waiting list section as per jason feedback */}
            {/* <Text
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
            /> */}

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
                onChangeText={value =>
                  selectPlayerFun(value.replace(/[^0-9]/g, ''))
                }
                placeholder={'Labels.scramble.leaveBlankUnlimited'}
                keyboardType={InputMode.numeric}
                label={'Labels.scramble.maxPlayersOnList'}
                containerStyle={styles.innerInputStyle}
                inputStyle={styles.inputStyle}
                maxLength={CountInt.count4}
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
              setValue={val => {
                handleRepeatValueChange(val),
                  setTimeout(() => {
                    scrollViewRef.current?.scrollToEnd({ animated: true });
                  }, Timeout.timeout200);
              }}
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
                  setValue={val => {
                    setRepeatEndValue(val),
                      setTimeout(() => {
                        scrollViewRef.current?.scrollToEnd({ animated: true });
                      }, Timeout.timeout200);
                  }}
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
                    minimumDate={new Date(selectedDate)}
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
            onBackPress={onCancelPress}
            onNextPress={() => {
              if (isProcessing) return;
              setIsProcessing(true);
              try {
                onClickNext(
                  isEdit
                    ? BracketBuilderEnum.EDIT
                    : BracketBuilderEnum.NEW_GAME,
                );
              } finally {
                setIsProcessing(false);
              }
            }}
          />
        </View>
      </View>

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
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontMedium3}
            lineHeight={Spacing.large3}
            content={'Labels.brackets.selectLocation'}
          />
          <TouchableOpacity
            style={styles.popupHeaderCrossIcon}
            activeOpacity={Opacity.opacity7}
            onPress={() => setShowLocations(false)}>
            <CrossIcon color={theme.colors.contactListText} />
          </TouchableOpacity>
        </View>
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === BracketBuilderEnum.SEARCH && styles.activeTabButton,
              styles.leftActiveTabButton,
            ]}
            onPress={() => {
              setActiveTab(BracketBuilderEnum.SEARCH),
                setCustomLatitude(CountInt.count0),
                setCustomLongitude(CountInt.count0),
                setCustomAddress('');
            }}>
            <Text
              content="Labels.scramble.searchLocation"
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontSmall4}
              color={
                activeTab === BracketBuilderEnum.SEARCH
                  ? Color.black
                  : Color.lightGray
              }
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === BracketBuilderEnum.CUSTOM && styles.activeTabButton,
              styles.rightActiveTabButton,
            ]}
            onPress={() => {
              setActiveTab(BracketBuilderEnum.CUSTOM), setLocation({});
            }}>
            <Text
              content="Labels.scramble.customLocation"
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontSmall4}
              color={
                activeTab === BracketBuilderEnum.CUSTOM
                  ? Color.black
                  : Color.lightGray
              }
            />
          </TouchableOpacity>
        </View>

        <Text
          fontFamily={Fonts.interRegular}
          fontSize={FontSizes.fontSmall4}
          lineHeight={Spacing.large2}
          color={Color.greyDim}
          style={styles.locationModalDesc}
          content={
            activeTab === BracketBuilderEnum.CUSTOM
              ? t('Labels.scramble.customLocationDesc')
              : t('Labels.scramble.selectLocationDesc')
          }
          links={[
            {
              text: t('Labels.scramble.SearchAndSelect'),
              onPress: () => { },
              style: styles.fontWeight,
            },
          ]}
        />

        {activeTab === BracketBuilderEnum.SEARCH ? (
          <View style={createAndPlayStyles.locationListContainer}>
            <AddCourt
              handleClose={() => setShowLocations(false)}
              onSaveCourts={() => { }}
              singleSelectCourt={val => {
                setLocation(val);
                setShowLocations(false);
              }}
              selectedLocation={[location]}
              routeFromName={screen.SCRAMBLE_BASIC_INFO}
              autoSearch={false}
            />
          </View>
        ) : (
          <View style={createAndPlayStyles.locationListContainer}>
            <CustomLocation
              onClickCustomLocation={(latlong, address) => {
                setCustomLatitude(latlong.lat),
                  setCustomLongitude(latlong.long),
                  setCustomAddress(address),
                  setShowLocations(false);
              }}
            />
          </View>
        )}
      </CustomBottomSheet>
    </CommonSafeAreaView>
  );
};

export default ScrambleBasicInfo;
