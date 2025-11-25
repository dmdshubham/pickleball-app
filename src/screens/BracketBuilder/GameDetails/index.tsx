import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Share,
  TouchableOpacity,
  View,
  TouchableWithoutFeedback,
} from 'react-native';
import moment from 'moment-timezone';
import { useSelector } from 'react-redux';
import { get } from 'lodash';
import { RouteProp, useFocusEffect, useRoute } from '@react-navigation/native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Header from '@components/Header';
import { goBack, navigate, navigationRef, pop, push } from '@utils/navUtils';
import {
  ArrowCircleLeft,
  ArrowCircleRight,
  ArrowRight,
  CalendarYellow,
  CreateOrganizePLusIcon,
  InviteLinkIcon,
  PlusWhite,
  VerticalDotsIcon,
} from '@assets/images';
import {
  ButtonRole,
  Color,
  CountInt,
  DateFormat,
  Durations,
  FlexDirection,
  Fonts,
  FontSizes,
  IconSize,
  LoaderSize,
  NewsAdZoneId,
  Opacity,
  Percentages,
  Spacing,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import Text from '@components/Text';
import * as screens from '@constants/screens';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import {
  BracketBuilderEnum,
  BracketFormatEnum,
  DeepLinkType,
  DirectionEnum,
  GameRequestStatus,
  PickupGameStatusType,
  Status,
  Times,
  updateStatusApiEnum,
} from '@enums/ENUM';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Button from '@components/Button';
import CommonAlertModal from '@components/CommonAlertModal';
import { RootState } from '@redux/store';
import {
  GetPickupGameTypes,
  PickupGamePlayerCountProps,
  PickupGamePlayerListProps,
  ScanQrResponseTypes,
} from '../../../types/common';
import { RootStackParamList } from '../../../types/navigationTypes';
import { GameDayTypeProps } from '../types';
import { createGameInfoStyles } from './styles';
import {
  putUpdateGameDayStatus,
  getSingleGameDayDetails,
  postUpdateGameStatus,
  removePickupGame,
  fetchPickupGamePlayerCount,
  fetchPickupGamePlayerList,
  pauseRecurringPickupGame,
  cancelRecurringPickupGame,
} from '@redux/reducers/bracketsSlice';
import GameDetailsScheduleInfo from './components/GameDetailsScheduleInfo';
import { UserStatusComponent } from './components/UserStatusComponent';
import { StatusUpdateSheet } from '../components/StatusUpdateSheet';
import { useGameRequest } from '@redux/hooks/useGameRequest';
import {
  InviteAcceptedSheet,
  PublicInviteAcceptedSheet,
} from '../components/InviteAcceptedSheet';
import {
  InvitationRequestComponent,
  PublicInviteComponent,
  GameStartedComponent,
} from './components/InviteComponent';
import { t } from 'i18next';
import { useTheme } from '@styles/theme/ThemeProvider';
import AdView from '@components/AdView';
import AbsoluteOptions from '../components/AbsoluteOptions';
import {
  gameDetailsAbsoluteOptions,
  schedulePickupGames,
} from '../../../data/DummyDataList';
import globalStyles from '@styles/globalStyles';
import BlueInfoIcon from '@assets/images/blueInfoIcon';
import { GameDetailsInfoSheet } from '../components/GameDetailsInfoSheet';
import {
  convertUTCtoTimezoneForDetails,
  convertUTCtoTimezoneTime,
  getTimeInCurrentTimeZone,
  getTimeWithCurrentTimeZone,
  rw,
} from '@utils/commonUtils';
import { useLookupTimezones } from '@screens/HomeFeed/YourProfile/hooks/useLookupTimezones';
import DuprIcon from '@assets/images/duprIcon';
import { useTinyUrl } from '@redux/hooks/useTinyUrl';
import { isGuestTokenUser, isGuestUser } from '@utils/authRoles';
import { ShowGlobalSignUpModal } from '@utils/SignupPopupProvider';
import { ShowGlobalToast } from '@utils/toastProvider';
import { Labels } from '@constants/labels';
import { getGetInvitedList } from '../Invite/ManageInvites/hooks/getGetInvitedList';
import { getTierListApi } from '@apis/Services/tiersService';
import Config from 'react-native-config';
import ShareIconNew from '@assets/images/shareIconNew';
import PauseGameModalComponent from './components/PauseGameModal';

type GameDetailsRouteProps = RouteProp<RootStackParamList, 'GameDetails'>;
interface GameDayStatusInfoProps {
  gameDayStartDate?: string;
  gameId?: string;
  gameDayId?: string;
  userStatus?: string;
  isWaiting?: boolean;
}

interface ScheduleGameDayInfoProps {
  uuid: string;
  start_time: string;
  status: string;
  user_status: string;
  is_waiting: boolean;
}

const GameDetails = () => {
  const route = useRoute<GameDetailsRouteProps>();
  const scrollViewRef = useRef<ScrollView>(null);
  const isGuestLogin = isGuestUser();
  const isGuestTokenLogin = isGuestTokenUser();
  const {
    dispatch,
    pickupGameDetails,
    pickupGameData,
    setPickupGameDetailData,
  } = useGetPickupGameDetails();
  const { userData } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );
  const { getTinyUrl } = useTinyUrl();
  const { getPickupGameInvitations } = useGameRequest();
  const { gameDayId, gameId, isOrganizer, routeFrom, isGameDayInvite } =
    route.params;
  const [gameInfoLoading, setGameInfoLoading] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showDeclineModal, setShowDeclineModal] = useState<boolean>(false);
  const [showUpdateStatusSheet, setShowUpdateStatusSheet] =
    useState<boolean>(false);
  const [currentGameDay, setCurrentGameDay] = useState<GameDayTypeProps>();
  const [updateStatus, setUpdateStatus] = useState<string>('');
  const [statusSelected, setStatusSelected] = useState<boolean>(false);
  const [showDeleteAlert, setShowDeleteAlert] = useState<boolean>(false);
  const [showCopyAlert, setShowCopyAlert] = useState<boolean>(false);
  const [showAbsoluteOptions, setShowAbsoluteOptions] =
    useState<boolean>(false);
  const [showGameDayPassedAlert, setShowGameDayPassedAlert] =
    useState<boolean>(false);
  const [showInviteAcceptedSheet, setShowInviteAcceptedSheet] =
    useState<boolean>(false);
  const [gameDayStatusInfo, setGameDayStatusInfo] =
    useState<GameDayStatusInfoProps>();
  const [showPublicInviteAcceptedSheet, setShowPublicInviteAcceptedSheet] =
    useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [gamePlayerStatusCount, setGamePlayerStatusCount] =
    useState<PickupGamePlayerCountProps>();
  const [gamePlayerListInfo, setGamePlayerListInfo] =
    useState<PickupGamePlayerListProps>();
  const [playerListLoading, setPlayerListLoading] = useState<boolean>(false);
  const [selectedPlayerListTab, setSelectedPlayerListTab] = useState<string>(
    updateStatusApiEnum.playing,
  );
  const [showDetailsModal, setShowDetailsModal] = useState<boolean>(false);
  const [showShareIndicator, setShowShareIndicator] = useState<boolean>(false);
  const [scrollPositionY, setScrollPositionY] = useState<number>(0);
  const [showCancelGamePopup, setShowCancelGamePopup] =
    useState<boolean>(false);
  const [showPauseGameSheet, setShowPauseGameSheet] = useState<boolean>(false);
  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const { lookupTimezone } = useLookupTimezones();

  const { theme } = useTheme();
  const GameInfoStyles = createGameInfoStyles(theme);
  const hasUnlimitedAccess =
    userData?.role_permissions?.GAME_MAKER_UNLIMITED_ACCESS;

  const envLink = Config.ENV === 'prod' ? 'pbgm.io' : 'pbgmio.dev';
  const envDomen = `${envLink}`;

  useFocusEffect(
    useCallback(() => {
      if (gameDayId && gameId) {
        _handlePickupGameInfo(gameId, true);
        _handleSingleGameDayDetails(gameDayId, gameId, true);
        setSelectedPlayerListTab(updateStatusApiEnum.playing);
      }
    }, [gameDayId, gameId]),
  );

  useEffect(() => {
    if (selectedPlayerListTab && currentGameDay?.UUID) {
      _handleGamePlayerList(
        currentGameDay?.UUID,
        selectedPlayerListTab,
        CountInt.count1,
      );
    }
  }, [selectedPlayerListTab]);

  const pastGameDays = pickupGameData?.past_game_days
    ? [...pickupGameData.past_game_days].reverse()
    : [];

  const allGameDays = pickupGameData
    ? [...pastGameDays, ...pickupGameData.upcoming_game_days]
    : [];

  const pickupGameInfo: GetPickupGameTypes | null = get(
    pickupGameData,
    'pickup_game',
    null,
  );
  useEffect(() => {
    if (
      routeFrom === DeepLinkType.gameShare &&
      pickupGameInfo?.set_private &&
      !currentGameDay?.user_status &&
      currentGameDay?.user_status === ''
    ) {
      ShowGlobalToast(
        'Labels.toast.youAreNotInvited',
        ToastEnumType.info,
        Timeout.timeout0,
        ToastEnumType.modal,
        true,
      );
    }
  }, [routeFrom, pickupGameInfo?.set_private, currentGameDay?.user_status]);

  const _handleSingleGameDayDetails = useCallback(
    (game_Day_Id: string, gameId: string, isTriggerApi?: boolean) => {
      setIsLoading(true);
      dispatch(
        getSingleGameDayDetails({
          gameDayId: game_Day_Id,
          gameId: gameId,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            let response = res.payload as GameDayTypeProps;
            setCurrentGameDay(response);
          }
        })
        .finally(() => {
          setIsLoading(false);
          _handleGamePlayerCount(game_Day_Id);
          if (isTriggerApi) {
            _handleGamePlayerList(
              game_Day_Id,
              selectedPlayerListTab,
              CountInt.count1,
            );
          }
        });
    },
    [dispatch, selectedPlayerListTab],
  );
  const _handleGamePlayerCount = useCallback(
    (game_day_id: string) => {
      dispatch(fetchPickupGamePlayerCount(game_day_id))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            setGamePlayerStatusCount(res.payload as PickupGamePlayerCountProps);
          }
        })
        .finally(() => {});
    },
    [dispatch],
  );
  const _handlePickupGameInfo = useCallback(
    (game_id: string, isLoading: boolean, isPauseGame?: boolean) => {
      setGameInfoLoading(isLoading);
      dispatch(pickupGameDetails(game_id))
        .then(gameResp => {
          if (gameResp.meta.requestStatus === Status.FULLFILLED) {
            setPickupGameDetailData(gameResp.payload);
            if (isPauseGame) {
              const remainingPastGameDays = gameResp.payload?.past_game_days
                ? [...gameResp.payload?.past_game_days]?.reverse()
                : [];
              const remainingGameDays = pickupGameData
                ? [
                    ...remainingPastGameDays,
                    ...gameResp.payload?.upcoming_game_days,
                  ]
                : [];
              const lastItem =
                remainingGameDays[remainingGameDays.length - CountInt.count1];
              const lastUuid = lastItem?.uuid ?? null;
              navigationRef.setParams({
                gameDayId: lastUuid,
              });
              _handleSingleGameDayDetails(lastUuid, gameId, true);
            }
          }
        })
        .finally(() => {
          setGameInfoLoading(false);
          setRefreshing(false);
        });
    },
    [dispatch, pickupGameDetails],
  );
  const _handleGamePlayerList = useCallback(
    (game_day_id: string, tab_status: string, offset: number) => {
      setPlayerListLoading(true);
      dispatch(
        fetchPickupGamePlayerList({
          game_day_id: game_day_id,
          status: tab_status,
          page: offset,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            setGamePlayerListInfo(res.payload as PickupGamePlayerListProps);
            setTimeout(() => {
              scrollViewRef.current?.scrollTo?.({
                y: Math.max(
                  CountInt.count0,
                  scrollPositionY + CountInt.count100,
                ),
              });
            }, Timeout.timeout300);
          }
        })
        .finally(() => setPlayerListLoading(false));
    },
    [dispatch],
  );

  const is24HoursPassed =
    moment().diff(moment(currentGameDay?.StartTime), Times.HOURS) >=
    CountInt.count24;

  const isRepeatedGame =
    pickupGameInfo?.repeated === BracketBuilderEnum.REPEAT_NEVER ? false : true;

  const isAdminOrganizer =
    isOrganizer || userData?.role_permissions?.GAME_MAKER_ADMIN;

  const _handleGoToGameDay = useCallback(() => {
    if (is24HoursPassed && !isRepeatedGame && !isGameDayCompleted) {
      setShowGameDayPassedAlert(true);
    } else {
      push(screens.PICKUP_CREATED_GAMES, {
        gameId: pickupGameInfo?.uuid,
        isOrganiser: isOrganizer,
        gameDayId: currentGameDay?.UUID,
        routeFrom: routeFrom,
      });
    }
  }, [
    navigate,
    currentGameDay?.UUID,
    pickupGameInfo?.uuid,
    isOrganizer,
    pickupGameInfo?.game_format_id,
    is24HoursPassed,
  ]);

  const isPastGameDay = pickupGameData?.past_game_days.some(
    item => item?.uuid === currentGameDay?.UUID,
  );

  const isGameDayCompleted =
    currentGameDay?.Status === PickupGameStatusType.GameComplete;
  const isGameDayStarted =
    currentGameDay?.Status === PickupGameStatusType.MatchStarted;
  const isGameOptInOrCreated =
    currentGameDay?.Status === PickupGameStatusType.OptIn ||
    currentGameDay?.Status === PickupGameStatusType.PoolsCreated;
  const isGameCreated =
    currentGameDay?.Status === PickupGameStatusType.gameCreated;
  const isGameCancelled =
    currentGameDay?.Status === PickupGameStatusType.gameCancelled;
  const isGamePaused = pickupGameInfo?.stop_recurring;

  const switchGameDay = (
    direction: DirectionEnum.PREV | DirectionEnum.NEXT,
  ) => {
    if (!currentGameDay) {
      return;
    }
    if (!pickupGameInfo) {
      return;
    }
    const currentIndex = allGameDays.findIndex(
      day => day.uuid === currentGameDay?.UUID,
    );
    if (currentIndex === -CountInt.count1) {
      return;
    }
    let newIndex =
      direction === DirectionEnum.NEXT
        ? currentIndex + CountInt.count1
        : currentIndex - CountInt.count1;
    if (newIndex >= CountInt.count0 && newIndex < allGameDays.length) {
      navigationRef.setParams({
        gameDayId: allGameDays[newIndex].uuid,
      });
      _handleSingleGameDayDetails(
        allGameDays[newIndex].uuid,
        pickupGameInfo?.uuid,
        true,
      );
    }
  };

  const updateStatusTitle =
    gameDayStatusInfo?.userStatus === BracketBuilderEnum.PLAYING ||
    gameDayStatusInfo?.userStatus === BracketBuilderEnum.WAITING
      ? 'Buttons.NOT_PLAYING'
      : gameDayStatusInfo?.userStatus === BracketBuilderEnum.NOT_PLAYING &&
          !gameDayStatusInfo.isWaiting
        ? 'Buttons.PLAYING'
        : gameDayStatusInfo?.userStatus === BracketBuilderEnum.NOT_PLAYING &&
            gameDayStatusInfo.isWaiting
          ? 'Buttons.WAITING_LIST'
          : 'Buttons.WAITING_LIST';

  useEffect(() => {
    if (statusSelected) {
      if (
        gameDayStatusInfo?.userStatus === BracketBuilderEnum.PLAYING ||
        gameDayStatusInfo?.userStatus === BracketBuilderEnum.WAITING
      ) {
        setUpdateStatus(updateStatusApiEnum.not_paying);
      } else if (
        gameDayStatusInfo?.userStatus === BracketBuilderEnum.NOT_PLAYING &&
        gameDayStatusInfo.isWaiting
      ) {
        setUpdateStatus(updateStatusApiEnum.waitlisted);
      } else if (
        gameDayStatusInfo?.userStatus === BracketBuilderEnum.NOT_PLAYING &&
        !gameDayStatusInfo.isWaiting
      ) {
        setUpdateStatus(updateStatusApiEnum.playing);
      } else {
        setUpdateStatus(updateStatusApiEnum.waitlisted);
      }
    } else {
      setUpdateStatus('');
    }
  }, [statusSelected, gameDayStatusInfo]);

  const _handleUpdateGameDayStatus = useCallback(() => {
    if (
      currentGameDay?.UUID &&
      gameDayStatusInfo?.gameDayId &&
      pickupGameInfo &&
      userData
    ) {
      let gameDayId =
        currentGameDay?.UUID === gameDayStatusInfo?.gameDayId
          ? gameDayStatusInfo?.gameDayId
          : currentGameDay?.UUID;
      setIsLoading(true);
      dispatch(
        putUpdateGameDayStatus({
          game_day_id: gameDayStatusInfo?.gameDayId,
          status: updateStatus,
          player_id: userData?.uuid,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            _handleSingleGameDayDetails(gameDayId, pickupGameInfo?.uuid, true);
            _handlePickupGameInfo(pickupGameInfo?.uuid, false);
            getPickupGameInvitations(
              pickupGameInfo?.uuid,
              gameDayStatusInfo?.gameDayId,
            );
          }
        })
        .finally(() => {
          setIsLoading(false);
          setStatusSelected(false);
          setShowUpdateStatusSheet(false);
          setShowInviteAcceptedSheet(false);
          setShowPublicInviteAcceptedSheet(false);
          setUpdateStatus('');
        });
    }
  }, [
    dispatch,
    updateStatus,
    gameDayStatusInfo?.gameDayId,
    pickupGameInfo?.uuid,
    _handleSingleGameDayDetails,
    userData?.uuid,
    currentGameDay?.UUID,
    selectedPlayerListTab,
  ]);
  const _handleUpdateRequestStatus = useCallback(
    (status: string) => {
      if (isGuestLogin && !isGuestTokenLogin) {
        ShowGlobalSignUpModal();
        return;
      }
      if (currentGameDay && pickupGameInfo && userData?.uuid) {
        setIsLoading(true);
        dispatch(
          postUpdateGameStatus({
            game_id: pickupGameInfo?.uuid,
            status: status,
            player_id: userData?.uuid,
            game_day_id: currentGameDay?.UUID,
            is_game_day_invite: isGameDayInvite,
          }),
        )
          .then(res => {
            if (res.meta.requestStatus === Status.FULLFILLED) {
              if (status === GameRequestStatus.accepted) {
                const resData = res.payload as ScanQrResponseTypes;
                _handleSingleGameDayDetails(
                  currentGameDay?.UUID,
                  pickupGameInfo?.uuid,
                  true,
                );
                setGameDayStatusInfo({
                  gameDayId: currentGameDay?.UUID,
                  gameDayStartDate: resData?.next_game_day?.StartTime,
                  gameId: pickupGameInfo?.uuid,
                  userStatus: resData?.next_game_day?.user_status,
                  isWaiting: resData?.next_game_day.is_waiting,
                });
                pickupGameInfo.set_private
                  ? setShowInviteAcceptedSheet(true)
                  : setShowPublicInviteAcceptedSheet(true);
              } else {
                goBack();
              }
            }
          })
          .finally(() => {
            setIsLoading(false);
            setTimeout(() => setIsNavigating(false), Timeout.timeout1Sec);
          });
      }
    },
    [
      dispatch,
      pickupGameInfo?.uuid,
      userData?.uuid,
      currentGameDay?.UUID,
      isGameDayInvite,
    ],
  );
  const _handleOnPressUpdate = (
    isScheduleGameDay: boolean,
    scheduleDayInfo?: ScheduleGameDayInfoProps,
  ) => {
    if (isScheduleGameDay) {
      setShowUpdateStatusSheet(true);
      setGameDayStatusInfo({
        gameDayId: scheduleDayInfo?.uuid,
        gameDayStartDate: scheduleDayInfo?.start_time,
        gameId: pickupGameInfo?.uuid,
        userStatus: scheduleDayInfo?.user_status,
        isWaiting: currentGameDay?.is_waiting,
      });
    } else {
      setShowUpdateStatusSheet(true);
      setGameDayStatusInfo({
        gameDayId: currentGameDay?.UUID,
        gameDayStartDate: currentGameDay?.StartTime,
        gameId: currentGameDay?.PickupGameUUID,
        userStatus: currentGameDay?.user_status,
        isWaiting: currentGameDay?.is_waiting,
      });
    }
  };
  const _handleDeleteGame = () => {
    if (currentGameDay?.PickupGameUUID) {
      setIsLoading(true);
      dispatch(removePickupGame(currentGameDay?.PickupGameUUID))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            goBack();
          }
        })
        .finally(() => setIsLoading(false));
    }
  };

  const isPublicOrPrivate = pickupGameInfo?.set_private
    ? 'Labels.addCourt.Private'
    : 'Labels.addCourt.Public';

  const isAllowUpdateButton =
    !isGameDayStarted &&
    !isGameOptInOrCreated &&
    !isGameDayCompleted &&
    !isPastGameDay;

  const renderStatusComponent = () => {
    const userStatus = currentGameDay?.user_status;

    const isInviteCardCase =
      routeFrom === BracketBuilderEnum.InviteCard &&
      userStatus === BracketBuilderEnum.PENDING;

    const isPrivateInviteCase =
      pickupGameInfo?.set_private && userStatus === BracketBuilderEnum.PENDING;

    const isPublicInviteCase =
      !pickupGameInfo?.set_private &&
      (!userStatus || userStatus === BracketBuilderEnum.PENDING);

    const shouldShowUserStatus =
      userStatus && userStatus !== BracketBuilderEnum.PENDING;

    if (isInviteCardCase || isPrivateInviteCase) {
      return !isAllowUpdateButton ? (
        <GameStartedComponent />
      ) : (
        <InvitationRequestComponent
          onPressDecline={() => setShowDeclineModal(true)}
          onPressAccept={() => {
            if (isNavigating) return; // prevent double press
            setIsNavigating(true);
            _handleUpdateRequestStatus(GameRequestStatus.accepted);
          }}
        />
      );
    }
    if (isPublicInviteCase) {
      return !isAllowUpdateButton ? (
        <GameStartedComponent />
      ) : (
        <PublicInviteComponent
          onPressAccept={() =>
            _handleUpdateRequestStatus(GameRequestStatus.accepted)
          }
          acceptInviteLoading={isLoading}
        />
      );
    }
    if (shouldShowUserStatus) {
      return (
        <UserStatusComponent
          userStatus={userStatus}
          userData={userData}
          onPressUpdate={() => _handleOnPressUpdate(false)}
          isShowUpdateButton={isAllowUpdateButton}
        />
      );
    }

    return null;
  };
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setSelectedPlayerListTab(updateStatusApiEnum.playing);
    setTimeout(() => {
      _handlePickupGameInfo(gameId, true);
      _handleSingleGameDayDetails(currentGameDay?.UUID, gameId, true);
    }, Timeout.timeout1Sec);
  }, [currentGameDay?.UUID, gameId]);
  const _handleGameShareClick = async () => {
    let gameDayShareLink = 'https:/pickleball.com/gameShare/';
    let shareLink =
      gameDayShareLink +
      `game_id=&${currentGameDay?.PickupGameUUID}&game_day_id=${currentGameDay?.UUID}`;
    setShowShareIndicator(true);
    dispatch(
      getTinyUrl({
        url: `https://${envDomen}/?destination_url=${encodeURIComponent(shareLink)}`,
      }),
    )
      .then(res => {
        setTimeout(async () => {
          await Share.share({
            message:
              t('Labels.toast.shareGameMessage', {
                userName: `${userData?.first_name} ${userData?.last_name}`,
              }) + ` ${res.payload?.url}`,
          });
        }, Timeout.timeout150);
      })
      .finally(() => setShowShareIndicator(false));
  };
  const _handleGameInviteClick = async () => {
    let gameDayInviteLink = 'https:/pickleball.com/gameInvite/';
    let shareLink =
      gameDayInviteLink +
      `game_id=&${currentGameDay?.PickupGameUUID}&game_day_id=${currentGameDay?.UUID}&invited_by=${userData?.uuid}&inviter_name=${userData?.first_name + ' ' + userData?.last_name}`;
    setShowShareIndicator(true);
    dispatch(
      getTinyUrl({
        url: `https://${envDomen}/?destination_url=${encodeURIComponent(shareLink)}`,
      }),
    )
      .then(res => {
        setTimeout(async () => {
          await Share.share({
            message:
              t('Labels.toast.inviteGameMessage', {
                userName: `${userData?.first_name} ${userData?.last_name}`,
              }) + ` ${res.payload?.url}`,
          });
        }, Timeout.timeout150);
      })
      .finally(() => setShowShareIndicator(false));
  };
  const deviceTimezone = moment.tz.guess();
  const isEditEnabled =
    isAdminOrganizer &&
    !isGameDayCompleted &&
    !isGameDayStarted &&
    !isGameOptInOrCreated &&
    !is24HoursPassed;

  const isShowButtons =
    !is24HoursPassed &&
    !isGameDayCompleted &&
    !isGameDayStarted &&
    !isGameOptInOrCreated;

  const onPressOptions = (value: string) => {
    if (value == BracketFormatEnum.DELETE) {
      setShowDeleteAlert(true);
    } else if (value == BracketFormatEnum.EDIT) {
      setCurrentGameDay(null);
      push(screens.SCRAMBLE_BASIC_INFO, {
        isEdit: true,
        gameId: gameId,
        routeFrom: screens.GAME_DETAILS,
      });
    } else if (value == BracketFormatEnum.COPY) {
      setShowCopyAlert(true);
    } else if (value == BracketFormatEnum.CANCEL) {
      const hoursPassed = moment().diff(
        moment(currentGameDay?.StartTime),
        'hours',
      );
      if (isGameDayCompleted || isGameDayStarted) {
        ShowGlobalToast(
          'Alert.cannotCancelGameDay',
          ToastEnumType.error,
          Durations.Low,
          ToastEnumType.modal,
        );
      } else if (hoursPassed >= 24) {
        ShowGlobalToast(
          'Alert.cannotCancelPastGameDay',
          ToastEnumType.error,
          Durations.Low,
          ToastEnumType.modal,
        );
      } else {
        setShowCancelGamePopup(true);
      }
    } else if (value == BracketFormatEnum.PAUSE) {
      setShowPauseGameSheet(true);
    }
  };
  const convertTimezone = (timezoneId: string | number, time: string) => {
    if (timezoneId == CountInt.count0) {
      return;
    }
    const timezone = Array.isArray(lookupTimezone)
      ? lookupTimezone?.find(tz => tz.id == timezoneId)
      : null;
    if (!timezone) {
      return;
    }
    const formatedTime = convertUTCtoTimezoneTime(timezone, time);
    return formatedTime;
  };
  const convertDateTimezone = (timezoneId: number, time: string) => {
    if (timezoneId == CountInt.count0) {
      const formatTime = getTimeWithCurrentTimeZone(time);
      return formatTime;
    }
    const timezone = Array.isArray(lookupTimezone)
      ? lookupTimezone?.find(tz => tz.id == timezoneId)
      : null;
    if (!timezone) {
      const formatTime = getTimeWithCurrentTimeZone(time);
      return formatTime;
    }
    const formatedTime = convertUTCtoTimezoneForDetails(timezone, time);
    return formatedTime;
  };
  const filteredAbsoluteOptions = gameDetailsAbsoluteOptions
    .map(val => {
      const title = t(val.title);
      if (isGameCancelled && title === BracketBuilderEnum.CANCEL_GAME) {
        return {
          ...val,
          title: 'Labels.myAccount.uncancelGame', // or your desired key
        };
      }
      if (isGamePaused && title === BracketBuilderEnum.PAUSE_GAMES) {
        return {
          ...val,
          title: 'Labels.myAccount.unPauseGame', // or your desired key
        };
      }
      return val;
    })
    .filter(val => {
      const title = t(val.title);
      if (title === BracketBuilderEnum.EDIT && !isEditEnabled) {
        return false;
      }
      if (
        isGameCancelled &&
        (title === BracketBuilderEnum.EDIT ||
          title === BracketFormatEnum.COPY ||
          title === BracketBuilderEnum.PAUSE_GAMES)
      ) {
        return false;
      }
      if (
        isGamePaused &&
        (title === BracketBuilderEnum.EDIT ||
          title === BracketFormatEnum.COPY ||
          title === BracketBuilderEnum.CANCEL_GAME)
      ) {
        return false;
      }
      if (
        title === BracketBuilderEnum.DELETE &&
        !pickupGameData?.is_Delete_enabled
      ) {
        return false;
      }
      if (
        title === BracketBuilderEnum.PAUSE_GAMES &&
        pickupGameData?.pickup_game?.repeated ===
          BracketBuilderEnum.REPEAT_NEVER
      ) {
        return false;
      }
      return true;
    });

  const { totalCount: totalCountInvite } = getGetInvitedList();
  const showAddPlayerButton = isAdminOrganizer;
  const showGoToMatchesButton =
    currentGameDay?.user_status === BracketBuilderEnum.PENDING ||
    currentGameDay?.user_status === '';

  const renderHeaderRightIcons = () => {
    return (
      <View style={GameInfoStyles.headerLeftRowIconContainer}>
        {!isGameCancelled && !showGoToMatchesButton && (
          <TouchableOpacity
            onPress={_handleGameShareClick}
            style={{
              marginRight: Spacing.medium2,
            }}
            activeOpacity={Opacity.opacity7}>
            <View style={GameInfoStyles.iconBg}>
              <ShareIconNew
                color={theme.colors.textInActive}
                width={IconSize.large1}
                height={IconSize.large1}
              />
            </View>
          </TouchableOpacity>
        )}
        {isAdminOrganizer && (
          <TouchableOpacity
            activeOpacity={Opacity.opacity7}
            onPress={() => setShowAbsoluteOptions(!showAbsoluteOptions)}>
            <VerticalDotsIcon pathFill={theme.colors.text} />
          </TouchableOpacity>
        )}
      </View>
    );
  };
  const pauseRecurringGameDay = useCallback(
    (uuid: string, stop_recurring: boolean) => {
      const apiParams = {
        uuid: uuid,
        stop_recurring: stop_recurring,
      };
      setIsLoading(true);
      dispatch(pauseRecurringPickupGame(apiParams))
        .then(res => {
          if (res?.meta.requestStatus === Status.FULLFILLED) {
            if (stop_recurring) {
              _handlePickupGameInfo(gameId, true, stop_recurring);
            } else {
              _handlePickupGameInfo(gameId, true);
              _handleSingleGameDayDetails(currentGameDay?.UUID, gameId, true);
            }
          }
        })
        .finally(() => setIsLoading(false));
    },
    [currentGameDay?.UUID, gameId, pickupGameData],
  );
  const cancelRecurringGameDay = useCallback(
    (pickupGameUuid: string, uuid: string, status: boolean) => {
      const apiParams = {
        pickupGameUuid: pickupGameUuid,
        uuid: uuid,
        status: status,
      };
      setIsLoading(true);
      dispatch(cancelRecurringPickupGame(apiParams))
        .then(res => {
          if (res?.meta.requestStatus === Status.FULLFILLED) {
            _handlePickupGameInfo(gameId, true);
            _handleSingleGameDayDetails(currentGameDay?.UUID, gameId, true);
          }
        })
        .finally(() => setIsLoading(false));
    },
    [currentGameDay?.UUID, gameId],
  );

  return (
    <CommonSafeAreaView>
      <Header
        goBack={() => {
          if (routeFrom === BracketFormatEnum.BASIC_INFO) {
            pop(CountInt.count3);
          } else if (routeFrom === screens.SCHEDULE) {
            navigate(screens.SCHEDULE);
          } else if (routeFrom === screens.GAME_FEED) {
            navigate(screens.GAME_FEED, {
              screen: screens.EXPLORE_FEED,
              params: {
                tabName: Labels.exploreScreen.Games,
              },
            });
          } else if (routeFrom === BracketBuilderEnum.InviteCard) {
            navigate(screens.NOTIFICATIONS);
          } else {
            goBack();
          }
        }}
        titleStyle={GameInfoStyles.backTitleStyle}
        title="Buttons.BACK"
        rightElement={
          <View style={[GameInfoStyles.shareIconBG]}>
            <BlueInfoIcon color={theme.colors.background} />
          </View>
        }
        disabledHeaderRight={false}
        activeOpacity={Opacity.opacity8}
        onPressRightText={() => setShowDetailsModal(true)}
        otherElement={renderHeaderRightIcons()}
        disableOtherElement={false}
      />
      <View style={GameInfoStyles.parentContainer}>
        {gameInfoLoading ? (
          <ActivityIndicatorComponent
            color={Color.iris}
            visible={gameInfoLoading}
          />
        ) : (
          <>
            {(isLoading || showShareIndicator) && (
              <View style={GameInfoStyles.absoluteIndicator}>
                <ActivityIndicator
                  color={Color.white}
                  size={LoaderSize.Large}
                />
              </View>
            )}
            <ScrollView
              ref={scrollViewRef}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
              showsVerticalScrollIndicator={false}
              onScroll={event => {
                const currentOffset = event.nativeEvent.contentOffset.y;
                setScrollPositionY(currentOffset);
              }}
              contentContainerStyle={GameInfoStyles.scrollContainerStyle}>
              <>
                <View style={GameInfoStyles.userAndGameNameContainer}>
                  <View style={GameInfoStyles.inviterUserWrapper}>
                    <View>
                      <View style={GameInfoStyles.rowContainer}>
                        <Text
                          fontSize={FontSizes.fontMedium3}
                          fontFamily={Fonts.workSansSemiBold}
                          content={pickupGameInfo?.name ?? ''}
                          lineHeight={Spacing.large3}
                          style={GameInfoStyles.inviterNameText}
                          numberOfLines={CountInt.count2}
                        />
                        <Text
                          fontSize={FontSizes.fontSmall4}
                          fontFamily={Fonts.workSansMedium}
                          content={isPublicOrPrivate}
                          lineHeight={Spacing.large2}
                          color={theme.colors.primary}
                        />
                      </View>
                      {(pickupGameData?.location_details?.court_name ||
                        pickupGameInfo?.custom_address) && (
                        <Text
                          fontSize={FontSizes.fontSmall4}
                          fontFamily={Fonts.interRegular}
                          content={`${pickupGameData?.location_details?.court_name || pickupGameInfo?.custom_address}`}
                          lineHeight={Spacing.large2}
                          style={GameInfoStyles.locationNameText}
                          numberOfLines={CountInt.count2}
                        />
                      )}
                    </View>
                  </View>
                  <View style={GameInfoStyles.gameDayDateWrapper}>
                    {isRepeatedGame && (
                      <TouchableOpacity
                        onPress={() => switchGameDay(DirectionEnum.PREV)}
                        disabled={
                          currentGameDay?.UUID ===
                          allGameDays[CountInt.count0]?.uuid
                        }>
                        <ArrowCircleLeft
                          RectStroke={
                            currentGameDay?.UUID ===
                            allGameDays[CountInt.count0]?.uuid
                              ? theme.colors.deviderLine
                              : theme.colors.primary
                          }
                          width={IconSize.iconSize36}
                          height={IconSize.iconSize36}
                          pathFill={Color.black}
                        />
                      </TouchableOpacity>
                    )}
                    <Button
                      width={
                        isRepeatedGame
                          ? Percentages.percent73
                          : Percentages.hundred
                      }
                      sideImageComponent={
                        <CalendarYellow pathFill={Color.black} />
                      }
                      style={GameInfoStyles.gameDayDateButton}
                      title={convertDateTimezone(
                        pickupGameData?.pickup_game?.timezone_id,
                        currentGameDay?.StartTime,
                      )}
                      role={ButtonRole.transparentContainerYellow}
                      onPress={() => {
                        push(screens.GAME_DAY_DETAILS, {
                          gameName: pickupGameInfo?.name,
                          gameId: pickupGameInfo?.uuid,
                          isOrganizer: isOrganizer,
                          gameFormatId: pickupGameInfo?.game_format_id,
                        });
                      }}
                      activeOpacity={Opacity.opacity8}
                      titleStyle={GameInfoStyles.gameDayTextTitleStyle}
                      disabled={!isRepeatedGame}
                    />
                    {isRepeatedGame && (
                      <TouchableOpacity
                        onPress={() => switchGameDay(DirectionEnum.NEXT)}
                        disabled={
                          currentGameDay?.UUID ===
                          allGameDays[allGameDays.length - CountInt.count1]
                            ?.uuid
                        }
                        activeOpacity={Opacity.opacity8}>
                        <ArrowCircleRight
                          RectStroke={
                            currentGameDay?.UUID ===
                            allGameDays[allGameDays.length - CountInt.count1]
                              ?.uuid
                              ? theme.colors.deviderLine
                              : theme.colors.primary
                          }
                          width={IconSize.iconSize36}
                          height={IconSize.iconSize36}
                          pathFill={Color.black}
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                  {isGameCancelled && (
                    <View style={GameInfoStyles.cancelledGameContainer}>
                      <Text
                        fontSize={FontSizes.fontSmall4}
                        fontFamily={Fonts.interRegular}
                        content={
                          isRepeatedGame
                            ? 'Labels.brackets.theGameDayIsCancelled'
                            : 'Labels.brackets.theGameIsCancelled'
                        }
                        lineHeight={Spacing.large2}
                        color={Color.gameStatusRed}
                      />
                    </View>
                  )}
                  {isGamePaused && (
                    <View style={GameInfoStyles.pausedGameContainer}>
                      <Text
                        fontSize={FontSizes.fontSmall4}
                        fontFamily={Fonts.interRegular}
                        content={'Labels.brackets.theGameIsPaused'}
                        lineHeight={Spacing.large2}
                        color={Color.gameStatusOrange}
                      />
                    </View>
                  )}

                  {!isGameCancelled && (
                    <>
                      {isShowButtons &&
                        currentGameDay?.user_status &&
                        currentGameDay?.user_status !==
                          BracketBuilderEnum.PENDING && (
                          <View style={GameInfoStyles.rowButtonContainer}>
                            {showAddPlayerButton && (
                              <Button
                                onPress={async () => {
                                  if (pickupGameInfo?.set_private) {
                                    const params = {
                                      gameId: route?.params?.gameId,
                                    };
                                    let count = 0;
                                    const tierList =
                                      await getTierListApi(params);
                                    await tierList.forEach(item => {
                                      if (
                                        item.num_of_groups > 0 ||
                                        item.num_of_members > 0
                                      ) {
                                        count = count + 1;
                                      }
                                    });
                                    setTimeout(() => {
                                      if (count) {
                                        navigate(screens.GAME_TIER, {
                                          name: pickupGameInfo?.name,
                                          gameId: route?.params?.gameId,
                                        });
                                      } else {
                                        navigate(
                                          screens.BRACKET_INVITE_PLAYERS,
                                          {
                                            initialTab:
                                              totalCountInvite > CountInt.count0
                                                ? CountInt.count1
                                                : CountInt.count2,
                                            heading: t(
                                              'Labels.brackets.tierNumber',
                                              {
                                                tierNumber: CountInt.count1,
                                              },
                                            ),
                                            tierId: CountInt.count1,
                                            gameId: route?.params?.gameId,
                                            routeFrom: screens.GAME_DETAILS,
                                            isPrivet: true,
                                          },
                                        );
                                      }
                                    }, 500);
                                  } else {
                                    push(screens.BRACKET_INVITE_PLAYERS, {
                                      initialTab:
                                        totalCountInvite > CountInt.count0
                                          ? CountInt.count1
                                          : CountInt.count2,
                                      heading: '',
                                      tierId: CountInt.count1,
                                      gameId: route?.params?.gameId,
                                      routeFrom: screens.GAME_DETAILS,
                                    });
                                  }
                                }}
                                title="Buttons.ADD_PLAYER"
                                role={ButtonRole.primary}
                                width={
                                  isAdminOrganizer ||
                                  pickupGameInfo?.allow_players_to_invite_others
                                    ? Percentages.percent48
                                    : Percentages.hundred
                                }
                                sideImageComponent={<PlusWhite />}
                                titleStyle={GameInfoStyles.addButtonTitleStyle}
                                style={
                                  isAdminOrganizer ||
                                  pickupGameInfo?.allow_players_to_invite_others
                                    ? GameInfoStyles.buttonStyle
                                    : GameInfoStyles.addButtonStyle
                                }
                              />
                            )}
                            {(isAdminOrganizer ||
                              pickupGameInfo?.allow_players_to_invite_others) && (
                              <Button
                                onPress={_handleGameInviteClick}
                                title="Buttons.INVITE_LINK"
                                role={ButtonRole.transparentContainerYellow}
                                width={
                                  !showAddPlayerButton
                                    ? Percentages.hundred
                                    : Percentages.percent48
                                }
                                sideImageComponent={<InviteLinkIcon />}
                                titleStyle={GameInfoStyles.inviteTitleText}
                                style={GameInfoStyles.buttonStyle}
                              />
                            )}
                          </View>
                        )}
                      {renderStatusComponent()}
                    </>
                  )}
                </View>
                {!isGameCancelled && (
                  <>
                    {!showGoToMatchesButton && (
                      <TouchableOpacity
                        onPress={() => {
                          if (!isGameCreated) {
                            _handleGoToGameDay();
                          } else if (isAdminOrganizer) {
                            navigate(screens.SELECT_FORMAT, {
                              pickupGameOption:
                                BracketBuilderEnum.SCHEDULE_PICKUP_GAME,
                              listFormatData: schedulePickupGames,
                              gameId: pickupGameInfo?.uuid,
                              gameDayId: currentGameDay?.UUID,
                            });
                          } else if (isGameCreated && !isAdminOrganizer) {
                            ShowGlobalToast(
                              'Alert.gameIsNotOrganized',
                              ToastEnumType.info,
                              Timeout.timeout0,
                              ToastEnumType.modal,
                            );
                          }
                        }}
                        activeOpacity={Opacity.opacity8}
                        style={GameInfoStyles.organizePlayContainer}>
                        <View style={GameInfoStyles.rowFlex}>
                          <View style={GameInfoStyles.organizePlayTextWrapper}>
                            <Text
                              fontFamily={Fonts.workSansSemiBold}
                              fontSize={FontSizes.fontMedium3}
                              lineHeight={Spacing.large3}
                              content={
                                isAdminOrganizer && isGameCreated
                                  ? 'Labels.brackets.createOrganizedPlay'
                                  : 'Labels.brackets.goToMatches'
                              }
                              color={Color.white}
                            />
                            <Text
                              fontFamily={Fonts.interRegular}
                              fontSize={FontSizes.fontSmall4}
                              lineHeight={Spacing.large2}
                              content={
                                isAdminOrganizer && isGameCreated
                                  ? 'Labels.brackets.createOrganizedPlayDescription'
                                  : 'Labels.brackets.goToMatchesDescription'
                              }
                              color={Color.white}
                            />
                          </View>
                          {isAdminOrganizer && isGameCreated ? (
                            <CreateOrganizePLusIcon
                              pathStroke={Color.iris}
                              rectFill={Color.white}
                            />
                          ) : (
                            <View style={GameInfoStyles.rightArrowBackground}>
                              <ArrowRight fill={Color.iris} />
                            </View>
                          )}
                        </View>
                        {currentGameDay?.CountInDuprRatings ? (
                          <View
                            style={[
                              GameInfoStyles.rowFlex,
                              GameInfoStyles.currentGameDayFullText,
                            ]}>
                            <Text
                              fontFamily={Fonts.interRegular}
                              fontSize={rw(FontSizes.fontSmall3)}
                              lineHeight={Spacing.large3}
                              content={'Labels.brackets.matchResultsDUPR'}
                            />
                            <DuprIcon />
                          </View>
                        ) : null}
                      </TouchableOpacity>
                    )}
                    {/* <View style={globalStyles.marginTop16}>
                      {!hasUnlimitedAccess ? (
                        <AdView
                          imageStyle={globalStyles.newsStripAd}
                          zoneId={NewsAdZoneId}
                        />
                      ) : null}
                    </View> */}
                    <GameDetailsScheduleInfo
                      gameDetails={pickupGameInfo}
                      disabled={false}
                      organizerInfo={pickupGameData?.organizer}
                      playerCountInfo={gamePlayerStatusCount}
                      playerListInfo={gamePlayerListInfo}
                      playerListLoading={playerListLoading}
                      currentTabSelected={val => setSelectedPlayerListTab(val)}
                      isAdminOrganizer={isAdminOrganizer}
                      isWaiting={currentGameDay?.is_waiting}
                      currentGameDayInfo={currentGameDay}
                      isAllowUpdateOption={isAllowUpdateButton}
                      isGuestLogin={isGuestLogin}
                    />
                  </>
                )}
              </>
            </ScrollView>
          </>
        )}
      </View>
      {showAbsoluteOptions && (
        <TouchableWithoutFeedback onPress={() => setShowAbsoluteOptions(false)}>
          <View style={GameInfoStyles.absoluteModalView}>
            <TouchableWithoutFeedback onPress={() => {}}>
              <View>
                <AbsoluteOptions
                  style={GameInfoStyles.absoluteOptions}
                  data={filteredAbsoluteOptions}
                  isVisible={showAbsoluteOptions}
                  onClickMenuItem={id => {
                    setShowAbsoluteOptions(false);
                    onPressOptions(id);
                  }}
                  showItemSeparator={false}
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      )}
      <StatusUpdateSheet
        onClose={() => {
          setShowUpdateStatusSheet(false);
          setUpdateStatus('');
          setStatusSelected(false);
        }}
        gameDayDate={moment(gameDayStatusInfo?.gameDayStartDate)
          .tz(deviceTimezone)
          .format(`${DateFormat.dddd_MMM_DD}, ${DateFormat.H_MM_A_Z}`)}
        visible={showUpdateStatusSheet}
        onPressClose={() => {
          setShowUpdateStatusSheet(false);
          setUpdateStatus('');
          setStatusSelected(false);
        }}
        currentStatus={gameDayStatusInfo?.userStatus ?? ''}
        statusSelected={statusSelected}
        statusButtonTitle={updateStatusTitle}
        onPressCancelButton={() => {
          setShowUpdateStatusSheet(false);
          setStatusSelected(false);
          setUpdateStatus('');
        }}
        onPressSaveButton={() => _handleUpdateGameDayStatus()}
        onPressStatusButton={() => setStatusSelected(!statusSelected)}
        isLoading={isLoading}
      />
      <InviteAcceptedSheet
        onClose={() => {
          setShowInviteAcceptedSheet(false);
          setUpdateStatus('');
        }}
        visible={showInviteAcceptedSheet}
        onPressClose={() => {
          setShowInviteAcceptedSheet(false);
          setUpdateStatus('');
        }}
        onPressCancelButton={() => {
          setShowInviteAcceptedSheet(false);
          setUpdateStatus('');
        }}
        onPressSaveButton={() => _handleUpdateGameDayStatus()}
        isLoading={isLoading}
        currentGameDay={currentGameDay}
        nextGameDay={moment(currentGameDay?.StartTime)
          .tz(deviceTimezone)
          .format(DateFormat.ddd_MMM_DD_h_MM_A_z)}
        updateStatus={updateStatus}
        onPressNotPlaying={() => {
          setUpdateStatus(updateStatusApiEnum.not_paying);
        }}
        onPressPlaying={() => {
          if (currentGameDay?.is_waiting) {
            setUpdateStatus(updateStatusApiEnum.waitlisted);
          } else {
            setUpdateStatus(updateStatusApiEnum.playing);
          }
        }}
        isRepeated={
          pickupGameInfo?.repeated === BracketBuilderEnum.REPEAT_NEVER
            ? false
            : true
        }
        gameDayInfo={gameDayStatusInfo}
      />
      <GameDetailsInfoSheet
        onClose={() => setShowDetailsModal(false)}
        visible={showDetailsModal}
        eventName={pickupGameInfo?.name}
        organizerName={
          pickupGameData?.organizer?.organizer_first_name +
          ' ' +
          pickupGameData?.organizer?.organizer_last_name
        }
        locationName={pickupGameData?.location_details?.court_name}
        locationAddress={
          pickupGameData?.location_details?.full_address ||
          pickupGameInfo?.custom_address
        }
        isPrivate={pickupGameData?.pickup_game?.set_private}
        repeated={pickupGameData?.pickup_game?.repeated}
        startTime={
          pickupGameData?.pickup_game?.timezone_id
            ? convertTimezone(
                pickupGameData?.pickup_game?.timezone_id,
                pickupGameData?.pickup_game?.date_time_start,
              )
            : getTimeInCurrentTimeZone(
                pickupGameData?.pickup_game?.date_time_start,
              )
        }
        locationLatitude={
          pickupGameData?.location_details?.latitude ||
          pickupGameInfo?.custom_latitude
        }
        locationLongitude={
          pickupGameData?.location_details?.longitude ||
          pickupGameInfo?.custom_longitude
        }
        weatherUpdateDetails={pickupGameData?.location_details?.weather}
      />
      <PublicInviteAcceptedSheet
        onClose={() => {
          setShowPublicInviteAcceptedSheet(false);
          setUpdateStatus('');
        }}
        visible={showPublicInviteAcceptedSheet}
        onPressClose={() => {
          setShowPublicInviteAcceptedSheet(false);
          setUpdateStatus('');
        }}
        onPressCancelButton={() => {
          setShowPublicInviteAcceptedSheet(false);
          setUpdateStatus('');
        }}
        onPressSaveButton={() => _handleUpdateGameDayStatus()}
        isLoading={isLoading}
        currentGameDay={currentGameDay}
        nextGameDay={moment(currentGameDay?.StartTime)
          .tz(deviceTimezone)
          .format(DateFormat.ddd_MMM_DD_h_MM_A_z)}
        updateStatus={updateStatus}
        onPressPlaying={() => {
          if (currentGameDay?.is_waiting) {
            setUpdateStatus(updateStatusApiEnum.waitlisted);
          } else {
            setUpdateStatus(updateStatusApiEnum.playing);
          }
        }}
        gameDayInfo={gameDayStatusInfo}
        isRepeated={
          pickupGameInfo?.repeated === BracketBuilderEnum.REPEAT_NEVER
            ? false
            : true
        }
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={showDeclineModal}
        setSheetVisible={setShowDeclineModal}
        onPressFilledButton={() => setShowDeclineModal(false)}
        onPressTransparentButton={() => {
          setShowDeclineModal(false);
          setTimeout(() => {
            _handleUpdateRequestStatus(GameRequestStatus.deleted);
          }, Timeout.timeout200);
        }}
        filledButtonTitle={'Buttons.CANCEL'}
        transparentButtonTitle="Buttons.YES"
        buttonDirection={FlexDirection.row}
        content="Alert.decliningTheInvitation"
        contentStyle={GameInfoStyles.contentTextStyle}
        modalContainerStyle={GameInfoStyles.alertBoxContainer}
        buttonContainerStyle={GameInfoStyles.alertModalButtonWrapper}>
        <Text
          fontSize={FontSizes.fontSmall4}
          fontFamily={Fonts.interRegular}
          content="Alert.areYouSureWantToDeclineInvitation"
          lineHeight={Spacing.large2}
        />
      </CommonAlertModal>
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={showDeleteAlert}
        setSheetVisible={setShowDeleteAlert}
        onPressFilledButton={() => setShowDeleteAlert(false)}
        onPressTransparentButton={() => {
          setShowDeleteAlert(false);
          setTimeout(() => {
            _handleDeleteGame();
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
          lineHeight={Spacing.large2}
        />
      </CommonAlertModal>
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={showCopyAlert}
        setSheetVisible={setShowCopyAlert}
        onPressFilledButton={() => {
          push(screens.SCRAMBLE_BASIC_INFO, {
            isEdit: false,
            gameId: gameId,
            isCopy: true,
            isCopySetting: true,
            routeFrom: screens.GAME_DETAILS,
          });
          setShowCopyAlert(false);
        }}
        filledButtonTitle={'Labels.brackets.settingPlayers'}
        buttonDirection={FlexDirection.column}
        content="Labels.brackets.sureWantToCopy"
        contentStyle={GameInfoStyles.contentTextStyle}
        modalContainerStyle={GameInfoStyles.alertBoxContainer}
        hideTransparentButton>
        <View style={GameInfoStyles.currentGameDayFullText} />
        <Button
          activeOpacity={Opacity.opacity7}
          onPress={() => setShowCopyAlert(false)}
          width={Percentages.hundred}
          title={'Buttons.CANCEL'}
          role={ButtonRole.transparentContainerYellow}
          color={theme.colors.textActive}
        />
        <Button
          activeOpacity={Opacity.opacity7}
          onPress={() => {
            push(screens.SCRAMBLE_BASIC_INFO, {
              isEdit: false,
              gameId: gameId,
              isCopy: true,
              isCopySetting: false,
              routeFrom: screens.GAME_DETAILS,
            });
            setShowCopyAlert(false);
          }}
          width={Percentages.hundred}
          color={Color.chineseBlack}
          title={'Labels.brackets.settingOnly'}
          role={ButtonRole.primary}
          style={GameInfoStyles.marginTopLarge2}
        />
      </CommonAlertModal>
      <CommonAlertModal
        hideFilledButton
        transparentButtonTitle="Buttons.CLOSE"
        onPressTransparentButton={() => setShowGameDayPassedAlert(false)}
        isSheetVisible={showGameDayPassedAlert}
        setSheetVisible={setShowGameDayPassedAlert}
        showBlurBackground
        buttonDirection={FlexDirection.column}
        blurBackgroundColor={Color.velvetSmoke60Per}
        content={t('Alert.gameDayPassed', {
          date: moment(currentGameDay?.StartTime).format(DateFormat.ddd_MMM_DD),
        })}
        contentStyle={GameInfoStyles.gameDayPassedText}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={showCancelGamePopup}
        setSheetVisible={setShowCancelGamePopup}
        onPressTransparentButton={() => setShowCancelGamePopup(false)}
        onPressFilledButton={() => {
          setShowCancelGamePopup(false);
          setTimeout(() => {
            cancelRecurringGameDay(
              currentGameDay?.PickupGameUUID,
              currentGameDay?.UUID,
              isGameCancelled ? false : true,
            );
          }, Timeout.timeout200);
        }}
        filledButtonTitle={'Buttons.YES'}
        transparentButtonTitle="Buttons.NO"
        content={
          isGameCancelled
            ? isRepeatedGame
              ? 'Labels.myAccount.uncancelGameDay'
              : 'Labels.brackets.uncancelGame'
            : isRepeatedGame
              ? 'Labels.myAccount.cancelGameDay'
              : 'Labels.brackets.cancelGame'
        }
        contentStyle={GameInfoStyles.contentTextStyle}
        modalContainerStyle={GameInfoStyles.alertBoxContainer}>
        <Text
          fontSize={FontSizes.fontMedium1}
          fontFamily={Fonts.interRegular}
          content={
            isGameCancelled
              ? isRepeatedGame
                ? 'Alert.uncancelGameDayDescription'
                : 'Alert.uncancelGameDescription'
              : isRepeatedGame
                ? 'Alert.cancelGameDayDescription'
                : 'Alert.cancelGameDescription'
          }
          lineHeight={Spacing.large3}
        />
      </CommonAlertModal>
      <PauseGameModalComponent
        onPressSave={val => {
          setShowPauseGameSheet(false);
          setTimeout(() => {
            pauseRecurringGameDay(pickupGameInfo?.uuid, val);
          }, Timeout.timeout200);
        }}
        isVisible={showPauseGameSheet}
        isGamePaused={pickupGameInfo?.stop_recurring}
        onClose={() => setShowPauseGameSheet(false)}
      />
    </CommonSafeAreaView>
  );
};

export default GameDetails;
