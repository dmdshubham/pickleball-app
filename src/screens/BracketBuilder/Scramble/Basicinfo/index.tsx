/* eslint-disable complexity */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {
  ButtonRole,
  Color,
  CountInt,
  Durations,
  FlexDirection,
  FontSizes,
  Fonts,
  IconSize,
  InputMode,
  Length,
  Opacity,
  PAYWALL_OFFERINGS,
  Percentages,
  Spacing,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import Text from '@components/Text';
import Input from '@components/TextInput';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack, navigate, pop } from '@utils/navUtils';
import ToggleSwitch from '@components/ToggleSwitch';
import {
  kotcDuprBracketTypeData,
  maxPlayerData,
  roundRobinBracketTypeDummyData,
  roundRobinMaxPlayerData,
  scrambleEndRepeatDummyData,
  scrambleGenderDummyData,
  scrambleMaxPlayerData,
  scramblePlayOffFormatData,
  scrambleRepeatDummyData,
  scrambleStopAutomationPriorData,
  specifyGroupMoveOnData,
} from '../../../../data/DummyDataList';
import CustomeDropDown from '@components/CustomeDropDown';
import { useTranslation } from 'react-i18next';
import { GAME_DETAILS, MY_GAMES } from '@constants/screens';
import CustomBottomSheet from '@components/CustomBottomSheet';
import {
  bracketBuilderStyles,
  createAndPlayStyles,
} from '@screens/BracketBuilder/styles';
import {
  CrossIcon,
  DeleteTrashIcon,
  FavouriteSelected,
  LimeGreenCrossIcon,
  LocBlack,
  ProfileEdit,
} from '@assets/images';
import AddCourt from '@screens/SetStatus/AddCourt';
import { BracketCourtTypeProps } from '@screens/BracketBuilder/types';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import {
  BracketBuilderEnum,
  BracketFormatEnum,
  CalendarGameType,
} from '@enums/ENUM';
import useCreateNewPickupGame from '@redux/hooks/useCreateNewPickupGame';
import useGetBracketLookupField from '@redux/hooks/useGetBracketLookupField';
import moment from 'moment';
import { regex } from '@utils/commonUtils';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import { DuplicateIcon } from '@assets/images/duplicateIcon';
import CommonAlertModal from '@components/CommonAlertModal';
import { ScoreFormatOption, ScrambleBasicInfoProps } from './types';
import { styles } from './styles';
import DateTimeComponent from './components/DateTimeComponent';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import { DATE_FORMATS } from '@constants/formats';
import { ShowGlobalToast } from '@utils/toastProvider';
import { useEditPickupGameDetails } from '@redux/hooks/useEditPickupGameDetails';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import useDeletePickupGame from '@redux/hooks/useDeletePickupGame';
import useDuplicatePickupGame from '@redux/hooks/useDuplicatePickupGame';
import { usePaywall } from '@hooks/usePaywall';
import { GameInfoStyles } from '@screens/BracketBuilder/GameDetails/styles';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

const ScrambleBasicInfo: React.FC<ScrambleBasicInfoProps> = ({
  isEdit: propIsEdit,
  gameId: propGameId,
  gameFormatId: propGameFormatId,
  routeFrom: propRouteFrom,
  bracket_format_id: propBracketFormatId,
}) => {
  const { t } = useTranslation();

  const scrollViewRef = useRef<ScrollView>(null);

  const route = useRoute();
  const {
    isEdit: routeIsEdit,
    gameId: routeGameId,
    gameFormatId: routeGameFormatId,
    routeFrom: routeRouteFrom,
    bracket_format_id: routeBracketFormatId,
  } = route.params || {};
  const isEdit = propIsEdit ? propIsEdit : routeIsEdit;
  const gameId = propGameId ? propGameId : routeGameId;
  const gameFormatId = propGameFormatId ? propGameFormatId : routeGameFormatId;
  const routeFromName = propRouteFrom ? propRouteFrom : routeRouteFrom;
  const bracketFormatId = propBracketFormatId
    ? propBracketFormatId
    : routeBracketFormatId;

  const [eventName, setEventName] = useState('');
  const [bracketType, setBracketType] = useState<string | number>(
    gameFormatId == CountInt.count1 ? CountInt.count7 : '',
  );
  const [maxPlayer, setMaxPlayer] = useState<string | number>('');
  const [gender, setGender] = useState<string | number>('');
  const [isWaitingList, setIsWaitingList] = useState(false);
  const [isPlayOff, setIsPlayOff] = useState(false);
  const [isPrivet, setIsPrivet] = useState(false);
  const [countRating, setCountRating] = useState(
    gameFormatId === CountInt.count4,
  );
  const [fromValue, setFromValue] = useState<number | string>('');
  const [toValue, setToValue] = useState<number | string>('');
  const [repeatValue, setRepeatValue] = useState<string | number>('');
  const [repeatEndValue, setRepeatEndValue] = useState<string | number>('');
  const [selectedEndRepeatDate, setSelectedEndRepeatDate] =
    useState<string>('');
  const [selectedEndRepeatTime, setSelectedEndRepeatTime] =
    useState<string>('');
  const [ratingFrom, setRatingFrom] = useState('');
  const [ratingTo, setRatingTo] = useState('');
  const [selectedStartDate, setSelectedStartDate] = useState<string>('');
  const [automationValue, setAutomationValue] = useState<string | number>('');
  const [specifyGroupMoveValue, setSpecifyGroupMoveValue] = useState<
    string | number
  >(CountInt.count0);
  const [playoffFormatValue, setPlayoffFormatValue] = useState<string | number>(
    CountInt.count10,
  );
  const [selectedStartTime, setSelectedStartTime] = useState<string>('');
  const [allowInvite, setAllowInvite] = useState<boolean>(false);
  const [allowToEditScore, setAllowToEditScore] = useState<boolean>(false);
  const [showLocations, setShowLocations] = useState<boolean>(false);
  const [location, setLocation] = useState<BracketCourtTypeProps>();
  const [allScoreFormat, setAllScoreFormat] = useState<ScoreFormatOption[]>([]);
  const [selectedScoreFormat, setSelectedScoreFormat] = useState<
    number | string
  >('');
  const [openDeleteAlert, setOpenDeleteAlert] = useState<boolean>(false);
  const [openDuplicateAlert, setOpenDuplicateAlert] = useState<boolean>(false);
  const [pickupGameFormatId, setPickupGameFormatId] =
    useState<number>(gameFormatId);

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

  const { sendNewPickupGameDetails, loading } = useCreateNewPickupGame();
  const { getScoreFormatsList, scoreFormat } = useGetBracketLookupField();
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
    if (isEdit) {
      getPickupGameData(gameId);
    }
  }, [isEdit]);

  useEffect(() => {
    getScoreFormatsList();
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
        // TODO : Will remove this commented line later once change EDIT API
        // resetPickupGameDetail();
      };
    }, []),
  );

  useEffect(() => {
    if (pickupGameData?.pickup_game && isEdit) {
      setEventName(pickupGameData?.pickup_game?.name);
      setBracketType(pickupGameData?.pickup_game?.format_id);
      setGender(pickupGameData?.pickup_game?.gender);
      setFromValue(
        pickupGameData?.pickup_game?.age_range_from == -1
          ? ''
          : pickupGameData?.pickup_game?.age_range_from,
      );
      setToValue(
        pickupGameData?.pickup_game?.age_range_to == -1
          ? ''
          : pickupGameData?.pickup_game?.age_range_to,
      );
      setRatingFrom(
        pickupGameData?.pickup_game?.rating_range_from == -1
          ? ''
          : String(pickupGameData?.pickup_game?.rating_range_from),
      );
      setRatingTo(
        pickupGameData?.pickup_game?.rating_range_to == -1
          ? ''
          : String(pickupGameData?.pickup_game?.rating_range_to),
      );
      setSelectedScoreFormat(
        String(pickupGameData?.pickup_game?.score_format_id),
      );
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
      setIsWaitingList(pickupGameData?.pickup_game?.use_waiting_list);
      setAutomationValue(
        pickupGameData?.pickup_game?.stop_automation_prior_to_start,
      );
      setIsPlayOff(pickupGameData?.pickup_game?.playoff_format);
      setSpecifyGroupMoveValue(
        pickupGameData?.pickup_game?.specify_how_many_per_group_move_on,
      );
      setPlayoffFormatValue(pickupGameData?.pickup_game?.playoff_format_type);
      setIsPrivet(pickupGameData?.pickup_game?.set_private);
      setAllowInvite(
        pickupGameData?.pickup_game?.allow_players_to_invite_others,
      );
      setCountRating(pickupGameData?.pickup_game?.count_in_dupr_ratings);
      setPickupGameFormatId(pickupGameData?.pickup_game?.game_format_id);
      setAllowToEditScore(
        pickupGameData?.pickup_game?.allow_players_to_enter_score,
      );
    }
  }, [pickupGameData]);

  useEffect(() => {
    if (scoreFormat.length > Length.length0) {
      const transformedScoreFormats = scoreFormat.map(
        ({ shorthand, score_format_id }) => ({
          label: shorthand,
          value: score_format_id,
        }),
      );
      setAllScoreFormat(transformedScoreFormats);

      const defaultFormat = scoreFormat.find(
        item => item.shorthand === BracketBuilderEnum.DEFAULT_SCORE,
      );

      if (defaultFormat && !isEdit) {
        setSelectedScoreFormat(defaultFormat.score_format_id);
        setRepeatValue(BracketBuilderEnum.REPEAT_NEVER);
        setGender(scrambleGenderDummyData[0].value);
        setMaxPlayer(CountInt.count4);
      }
    }
  }, [scoreFormat]);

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
      bracketType &&
      gender &&
      selectedScoreFormat &&
      selectedStartDate &&
      selectedStartTime &&
      repeatValue &&
      repeatEndValue &&
      repeatEndValue &&
      (repeatEndValue !== BracketBuilderEnum.ON_DATE ||
        (selectedEndRepeatDate && selectedEndRepeatTime))
    );
  };

  const onClickNext = async (apiType: string) => {
    if (
      (fromValue != '' && toValue == '') ||
      (toValue != '' && fromValue == '')
    ) {
      return ShowGlobalToast(
        'Alert.ageRangeError',
        ToastEnumType.error,
        Durations.Intermidiate,
        ToastEnumType.modal,
      );
    } else if (
      parseInt(fromValue) < CountInt.count9 ||
      parseInt(toValue) > CountInt.count91 ||
      parseInt(fromValue) > parseInt(toValue) ||
      parseInt(fromValue) == parseInt(toValue)
    ) {
      return ShowGlobalToast(
        'Alert.ageRangeError',
        ToastEnumType.error,
        Durations.Intermidiate,
        ToastEnumType.modal,
      );
    } else if (
      (ratingFrom != '' && ratingTo == '') ||
      (ratingTo != '' && ratingFrom == '')
    ) {
      return ShowGlobalToast(
        'Alert.ratingRangeError',
        ToastEnumType.error,
        Durations.Intermidiate,
        ToastEnumType.modal,
      );
    } else if (
      parseFloat(ratingFrom) > parseFloat(ratingTo) ||
      parseFloat(ratingFrom) == parseFloat(ratingTo)
    ) {
      return ShowGlobalToast(
        'Alert.ratingRangeError',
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
      selectedPreviousStartDate !== selectedStartDate ||
      selectedPreviousStartTime !== selectedStartTime ||
      repeatPreviousValue !== repeatValue ||
      repeatPreviousEndValue !== repeatEndValue ||
      selectedPreviousEndRepeatDate !== selectedEndRepeatDate
    ) {
      isChangeDateTime = true;
    }

    const data = {
      bracket_format_id: bracketFormatId, // TODO : It is static "4" for Scramble and Round robin
      format_id: bracketType,
      name: eventName,
      gender: gender,
      age_range_from: fromValue != '' ? parseInt(fromValue) : -1,
      age_range_to: toValue != '' ? parseInt(toValue) : -1,
      rating_range_from: ratingFrom != '' ? parseFloat(ratingFrom) : -1,
      rating_range_to: ratingTo != '' ? parseFloat(ratingTo) : -1,
      score_format_id: parseInt(selectedScoreFormat),
      max_players: maxPlayer != '' ? maxPlayer : -1,
      date_time_start: formatTime(selectedStartDate, selectedStartTime),
      repeated: repeatValue,
      end_repeated: repeatEndValue,
      end_repeated_time: formatTime(
        selectedEndRepeatDate,
        selectedEndRepeatTime,
      ),
      location_description: location?.court_name
        ? location?.court_name?.trim()
        : '',
      system_location_id: location?.location_id ? location?.location_id : -1,
      use_waiting_list: isWaitingList,
      stop_automation_prior_to_start: automationValue,
      playoff_format: isPlayOff,
      set_private: isPrivet,
      allow_players_to_invite_others: allowInvite,
      count_in_dupr_ratings: countRating,
      specify_how_many_per_group_move_on: specifyGroupMoveValue,
      playoff_format_type: playoffFormatValue,
      game_format_id: isEdit ? '' : pickupGameFormatId,
      allow_players_to_enter_score: allowToEditScore,
    };
    if (apiType === BracketBuilderEnum.NEW_GAME) {
      const response = await sendNewPickupGameDetails(data);
      if (response) {
        navigate(GAME_DETAILS, {
          isOrganizer: true,
          gameFormatId: pickupGameFormatId,
          gameId: response?.data?.results?.pickup_game?.uuid,
          gameDayId: response?.data?.results?.pickup_game_days[0]?.uuid,
          routeFrom: BracketFormatEnum.BASIC_INFO,
        });
      }
    } else {
      const notChangedDateData = {
        category_id: CountInt.count1,
        bracket_format_id: bracketFormatId, // TODO : It is static "4" for Scramble and Round robin
        format_id: bracketType,
        name: eventName,
        gender: gender,
        age_range_from: fromValue != '' ? parseInt(fromValue) : -1,
        age_range_to: toValue != '' ? parseInt(toValue) : -1,
        rating_range_from: ratingFrom != '' ? parseFloat(ratingFrom) : -1,
        rating_range_to: ratingTo != '' ? parseFloat(ratingTo) : -1,
        score_format_id: parseInt(selectedScoreFormat),
        max_players: maxPlayer != '' ? maxPlayer : -1,
        location_description: location?.court_name
          ? location?.court_name?.trim()
          : '',
        system_location_id: location?.location_id ? location?.location_id : -1,
        use_waiting_list: isWaitingList,
        stop_automation_prior_to_start: automationValue,
        playoff_format: isPlayOff,
        set_private: isPrivet,
        allow_players_to_invite_others: allowInvite,
        count_in_dupr_ratings: countRating,
        specify_how_many_per_group_move_on: specifyGroupMoveValue,
        playoff_format_type: playoffFormatValue,
        game_format_id: isEdit ? '' : pickupGameFormatId,
        allow_players_to_enter_score: allowToEditScore,
      };

      editPickupGame(isChangeDateTime ? data : notChangedDateData, gameId);
    }
  };

  const resetAllTheState = async () => {
    setEventName('');
    setBracketType(
      gameFormatId == CountInt.count1 ? CountInt.count7 : CountInt.count0,
    );
    setMaxPlayer('');
    setGender('');
    setIsWaitingList(false);
    setIsPlayOff(false);
    setIsPrivet(false);
    setCountRating(gameFormatId === CountInt.count4);
    setFromValue('');
    setToValue('');
    setRepeatValue('');
    setRepeatEndValue('');
    setSelectedEndRepeatDate('');
    setSelectedEndRepeatTime('');
    setRatingFrom('');
    setRatingTo('');
    setSelectedStartDate('');
    setAutomationValue('');
    setSpecifyGroupMoveValue(CountInt.count0);
    setPlayoffFormatValue(CountInt.count10);
    setSelectedStartTime('');
    setAllowInvite(false);
    setAllowToEditScore(false);
    setShowLocations(false);
    setLocation({});
    setAllScoreFormat([]);
    setSelectedScoreFormat('');
    setPickupGameFormatId(gameFormatId);
  };

  const formatTime = (date: string, time: string) => {
    return moment(`${date} ${time}`, 'YYYY-MM-DD hh:mm a').utc().toISOString();
  };

  const onWaitingListToggle = (isEnabled: boolean) => {
    setIsWaitingList(isEnabled);
  };
  const onPlayoffToggle = (isEnabled: boolean) => {
    setIsPlayOff(isEnabled);
  };
  const onPrivetToggle = async (isEnabled: boolean) => {
    if (isSubscribed) {
      setIsPrivet(isEnabled);
    } else {
      handlePaywall(PAYWALL_OFFERINGS.PRIVATE_PICKUP_GAMES);
    }
  };
  const onCountRatingToggle = (isEnabled: boolean) => {
    setCountRating(isEnabled);
  };
  const allowPlayerInviteToggle = async (isEnabled: boolean) => {
    if (isSubscribed) {
      setAllowInvite(isEnabled);
    } else {
      handlePaywall(PAYWALL_OFFERINGS.PRIVATE_PICKUP_GAMES);
    }
  };

  const allowPlayerToScoreToggle = (isEnabled: boolean) => {
    setAllowToEditScore(isEnabled);
  };

  const handleRatingInput = (
    val: string,
    setValue: React.Dispatch<React.SetStateAction<string>>,
  ) => {
    if (val === '') {
      setValue('');
      return;
    }
    let formattedValue = val.replace(regex.skillReplace, '');
    if (
      !formattedValue.includes('.') &&
      formattedValue.length > Length.length1
    ) {
      formattedValue = formattedValue[0] + '.' + formattedValue.slice(1);
    }
    const [integerPart, decimalPart = ''] = formattedValue.split('.');
    const clampedInteger = Math.min(
      Math.max(parseInt(integerPart || '0', 10), 2),
      8,
    );
    formattedValue = `${clampedInteger}.${decimalPart}`;
    setValue(formattedValue);
  };

  const onBlurFunction = (
    value: string,
    setValue: React.Dispatch<React.SetStateAction<string>>,
  ) => {
    if (value != '') {
      const [integerPart, decimalPart = ''] = value.split('.');
      const paddedDecimal = decimalPart.padEnd(3, '0').slice(0, 3);
      const finalValue = `${integerPart}.${paddedDecimal}`;
      setValue(finalValue);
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

  return (
    <SafeAreaView style={styles.safeArea}>
      <ActivityIndicatorComponent visible={loading} />
      <View style={styles.container}>
        <ScrollView
          ref={scrollViewRef}
          style={styles.marginBottomMedium3}
          showsVerticalScrollIndicator={false}>
          {isEdit ? (
            <View style={styles.notAcceptBtnContainer}>
              {pickupGameData?.is_Delete_enabled ? (
                <Button
                  rightImageComponent={<DeleteTrashIcon />}
                  width={Percentages.percent45}
                  title={Buttons.DELETE + ' '}
                  role={ButtonRole.transparentContainerYellow}
                  color={Color.white}
                  onPress={() => setOpenDeleteAlert(true)}
                />
              ) : null}
              {/* Remove duplicate button option */}
              {/* <Button
                rightImageComponent={<DuplicateIcon />}
                iconColor={Color.chineseBlack}
                width={Percentages.percent48}
                color={Color.white}
                title={Buttons.DUPLICATE + ' '}
                role={ButtonRole.transparentContainerYellow}
                onPress={() => setOpenDuplicateAlert(true)}
              /> */}
            </View>
          ) : null}
          <Text
            content={
              pickupGameFormatId == CountInt.count1
                ? 'Labels.scramble.scrambleTitle'
                : pickupGameFormatId === CountInt.count3
                  ? 'Labels.brackets.kingOfTheCourt'
                  : pickupGameFormatId === CountInt.count4
                    ? 'Labels.brackets.DUPRRattingSession'
                    : 'Labels.scramble.roundRobin'
            }
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontLarge2}
            style={styles.setLoc}
          />
          <Text
            content={'Labels.scramble.scrambleInfoDesc'}
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontMedium1}
            style={styles.setDesc}
          />

          <View style={styles.inputContainerStyle}>
            <Input
              value={eventName}
              onChangeText={value => setEventName(value)}
              placeholder={'Labels.scramble.enterEventName'}
              label={'Labels.scramble.eventName'}
              containerStyle={styles.innerInputStyle}
              inputStyle={styles.inputStyle}
              rightImageComponent={
                eventName.length > CountInt.count0 ? (
                  <LimeGreenCrossIcon />
                ) : null
              }
              handleOnPress={() => setEventName('')}
            />
          </View>
          {pickupGameFormatId != CountInt.count1 ? (
            <>
              <Text
                content={'Labels.scramble.bracketType'}
                style={styles.label}
              />
              <CustomeDropDown
                data={
                  pickupGameFormatId == CountInt.count4 ||
                  pickupGameFormatId == CountInt.count3
                    ? kotcDuprBracketTypeData
                    : roundRobinBracketTypeDummyData
                }
                value={bracketType}
                setValue={setBracketType}
                placeholder={t('Labels.scramble.select')}
                dropDownStyle={[
                  styles.dropDownStyle,
                  { marginBottom: Spacing.large1 },
                ]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.placeholderStyle}
              />
            </>
          ) : null}

          <Text content={'Labels.scramble.gender'} style={styles.label} />

          <CustomeDropDown
            data={scrambleGenderDummyData}
            value={gender}
            setValue={setGender}
            placeholder={t('Labels.scramble.select')}
            dropDownStyle={styles.dropDownStyle}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.placeholderStyle}
          />

          <Text
            content={'Labels.scramble.ageRange'}
            style={[styles.mainLabel, styles.marginBottomSmall3]}
          />

          <View style={styles.rowFlex}>
            <View style={{ width: Percentages.percent48 }}>
              <Text
                content={'Labels.scramble.from'}
                style={[styles.label, styles.marginVerticalMedium1]}
              />
              <TextInput
                style={styles.maxPlayerInput}
                placeholder={t('Labels.scramble.any')}
                placeholderTextColor={Color.dimGray}
                keyboardType={InputMode.numeric}
                defaultValue={String(fromValue)}
                onChangeText={val => setFromValue(val)}
                maxLength={Length.length2}
                allowFontScaling={false}
              />
            </View>
            <View style={{ width: Percentages.percent48 }}>
              <Text
                content={'Labels.scramble.to'}
                style={[styles.label, styles.marginVerticalMedium1]}
              />
              <TextInput
                style={[styles.maxPlayerInput, { marginRight: Spacing.small5 }]}
                placeholder={t('Labels.scramble.any')}
                placeholderTextColor={Color.dimGray}
                keyboardType={InputMode.numeric}
                defaultValue={String(toValue)}
                onChangeText={val => setToValue(val)}
                maxLength={Length.length2}
                allowFontScaling={false}
              />
            </View>
          </View>

          <Text
            content={'Labels.scramble.ratingRange'}
            style={[styles.mainLabel, styles.marginBottomSmall3]}
          />

          <View style={styles.rowFlex}>
            <View style={{ width: Percentages.percent48 }}>
              <Text
                content={'Labels.scramble.from'}
                style={[styles.label, styles.marginVerticalMedium1]}
              />
              <TextInput
                style={styles.maxPlayerInput}
                placeholder={t('Labels.scramble.any')}
                placeholderTextColor={Color.dimGray}
                keyboardType={InputMode.numeric}
                defaultValue={ratingFrom}
                onChangeText={val => handleRatingInput(val, setRatingFrom)}
                onBlur={() => onBlurFunction(ratingFrom, setRatingFrom)}
                maxLength={Length.length5}
                allowFontScaling={false}
              />
            </View>
            <View style={{ width: Percentages.percent48 }}>
              <Text
                content={'Labels.scramble.to'}
                style={[styles.label, styles.marginVerticalMedium1]}
              />
              <TextInput
                style={[styles.maxPlayerInput, { marginRight: Spacing.small5 }]}
                placeholder={t('Labels.scramble.any')}
                placeholderTextColor={Color.dimGray}
                keyboardType={InputMode.numeric}
                defaultValue={ratingTo}
                onChangeText={val => handleRatingInput(val, setRatingTo)}
                onBlur={() => onBlurFunction(ratingTo, setRatingTo)}
                maxLength={Length.length5}
                allowFontScaling={false}
              />
            </View>
          </View>

          <Text
            content={'Labels.scramble.scoreFormat'}
            style={[styles.label, styles.marginBottomSmall3]}
          />

          <CustomeDropDown
            data={allScoreFormat}
            value={selectedScoreFormat}
            setValue={setSelectedScoreFormat}
            placeholder={t('Labels.scramble.scoreFormatPlaceholder')}
            dropDownStyle={styles.dropDownStyle}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.placeholderStyle}
            parentScrollViewRef={scrollViewRef}
          />

          <Text
            content={
              bracketType == CountInt.count1 || bracketType == CountInt.count999
                ? 'Labels.scramble.maxTeams'
                : 'Labels.scramble.maxPlayers'
            }
            style={[styles.label, styles.marginBottomSmall3]}
          />

          <CustomeDropDown
            data={
              pickupGameFormatId != CountInt.count2
                ? roundRobinMaxPlayerData
                : scrambleMaxPlayerData
            }
            value={maxPlayer}
            placeholder={t('Labels.scramble.unlimited')}
            setValue={val => selectPlayerFun(val)}
            dropDownStyle={styles.dropDownStyle}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.placeholderStyle}
          />

          <Text
            content={'Labels.scramble.dateTime'}
            style={[styles.label, styles.marginBottomSmall3]}
          />

          <DateTimeComponent
            selectedDate={selectedStartDate}
            setSelectedDate={setSelectedStartDate}
            setSelectedTime={setSelectedStartTime}
            selectedTime={selectedStartTime}
            maxDate={moment()
              .add(CountInt.count1, CalendarGameType.MONTH)
              .valueOf()}
          />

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
                dropDownStyle={[styles.dropDownStyle, styles.marginLeftLarge2]}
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

          <Text
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.workSansMedium}
            content={'Labels.brackets.location'}
            style={createAndPlayStyles.enterTheDetailsText}
          />
          <TouchableOpacity
            onPress={() => setShowLocations(true)}
            style={createAndPlayStyles.addLocationWrapper}>
            {location?.court_name ? (
              <>
                {isFavorite ? (
                  <FavouriteSelected
                    height={Spacing.xLarge3}
                    width={Spacing.xLarge3}
                  />
                ) : (
                  <LocBlack />
                )}
              </>
            ) : (
              <LocBlack
                fill={Color.lightGrey}
                height={Spacing.xLarge3}
                width={Spacing.xLarge3}
              />
            )}
            <View style={createAndPlayStyles.valueTextWrapper}>
              <Text
                color={Color.lightGrey}
                fontSize={FontSizes.fontMedium3}
                content={
                  location?.court_name
                    ? location.court_name?.trim()
                    : t('Labels.scramble.addLocation')
                }
              />
            </View>
            <TouchableOpacity
              onPress={() => setShowLocations(true)}
              style={createAndPlayStyles.profileEdit}>
              <ProfileEdit size={IconSize.large4} />
            </TouchableOpacity>
          </TouchableOpacity>

          <View style={[styles.toggleContainer, styles.marginTopLarge]}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.waitingList'}
            />

            <ToggleSwitch
              isToggled={isWaitingList}
              onChangeToggle={val => onWaitingListToggle(val)}
            />
          </View>

          {isWaitingList && (
            <>
              <Text
                content={'Labels.scramble.stopAutomationPrior'}
                style={[
                  styles.label,
                  styles.marginBottomSmall3,
                  styles.marginLeftLarge2,
                ]}
              />
              <CustomeDropDown
                data={scrambleStopAutomationPriorData}
                value={automationValue}
                setValue={val => setAutomationValue(val)}
                placeholder={t('Labels.scramble.any')}
                dropDownStyle={[styles.dropDownStyle, styles.marginLeftLarge2]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.placeholderStyle}
              />
            </>
          )}

          {/* TODO: Remove this for phase 1 as per discuss with JSON */}
          {/* <View style={[styles.toggleContainer, styles.marginTopLarge]}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.playoff'}
            />
            <ToggleSwitch
              isToggled={isPlayOff}
              onChangeToggle={onPlayoffToggle}
            />
          </View> */}

          {isPlayOff && (
            <>
              <Text
                content={'Labels.scramble.specifyGroupMove'}
                style={[styles.label, styles.marginBottomSmall3]}
              />
              <CustomeDropDown
                data={specifyGroupMoveOnData}
                value={specifyGroupMoveValue}
                setValue={setSpecifyGroupMoveValue}
                placeholder={t('Labels.scramble.any')}
              />

              <Text
                content={'Labels.scramble.playoffFormat'}
                style={[styles.label, styles.marginBottomSmall3]}
              />
              <CustomeDropDown
                data={scramblePlayOffFormatData}
                value={playoffFormatValue}
                setValue={setPlayoffFormatValue}
                placeholder={t('Labels.scramble.any')}
              />
            </>
          )}
          <View style={[styles.toggleContainer, styles.marginTopLarge]}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.setPrivate'}
            />
            <ToggleSwitch
              isToggled={isPrivet}
              onChangeToggle={onPrivetToggle}
            />
          </View>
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

          <View style={[styles.toggleContainer, styles.marginTopLarge]}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.allowPlayersToEnterScore'}
            />
            <ToggleSwitch
              isToggled={allowToEditScore}
              onChangeToggle={allowPlayerToScoreToggle}
            />
          </View>
          {pickupGameFormatId !== CountInt.count4 ? (
            <View style={[styles.toggleContainer, styles.marginTopLarge]}>
              <Text
                style={styles.normalText}
                content={'Labels.scramble.countDuprRating'}
              />
              <ToggleSwitch
                isToggled={countRating}
                onChangeToggle={onCountRatingToggle}
              />
            </View>
          ) : null}
        </ScrollView>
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
        <View style={bracketBuilderStyles.listHeaderContainerStyle}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge2}
            content={'Labels.brackets.selectLocation'}
          />
          <TouchableOpacity
            style={bracketBuilderStyles.popupHeaderCrossIcon}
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
