import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  TouchableWithoutFeedback,
  RefreshControl,
  Image,
} from 'react-native';
import {
  ButtonRole,
  Color,
  CountInt,
  Durations,
  FlexDirection,
  FontSizes,
  Fonts,
  Opacity,
  Percentages,
  Spacing,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import Text from '@components/Text';
import { createAndPlayStyles } from '@screens/BracketBuilder/styles';
import { createKotcMatchesStyles } from './styles';
import RefreshIcon from '@assets/images/refreshIcon';
import {
  FriendsDataPropType,
  MatchesListProps,
  MatchPlayerTypeProps,
  SwitchTabPropsTypes,
} from '@screens/BracketBuilder/types';
import Button from '@components/Button';
import CommonAlertModal from '@components/CommonAlertModal';
import SubPlayerModal from '@screens/BracketBuilder/components/SubPlayerModal';
import PlayerSearchModal from '@screens/BracketBuilder/components/PlayerSearchModal';
import PlayerStatusBadge from '@screens/BracketBuilder/components/PlayerStatusBadge';
import { formatNumber, formatPlayerName } from '@utils/commonUtils';
import EditableScoreCard from '@screens/BracketBuilder/components/EditableScoreCard';
import {
  BracketBuilderEnum,
  BracketFormatEnum,
  MatchCompletedEnum,
  MatchStatusEnum,
  PickupGameStatusType,
  Status,
} from '@enums/ENUM';
import { usePickupGames } from '@redux/hooks/usePickupGames';
import { useTranslation } from 'react-i18next';
import { updatePoolsMatches } from '../../../models/bracketMatchesModal';
import { useFocusEffect } from '@react-navigation/native';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import usePickupGameDayDetail from '@redux/hooks/usePickupGameDayDetail';
import {
  postCreateMatchFromPools,
  updateMatchesScoreFormat,
  patchSubstitutePlayer,
} from '@redux/reducers/bracketsSlice';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { errorMessage } from '@constants/errorMessage';
import { push } from '@utils/navUtils';
import * as screens from '@constants/screens';
import { startOverMatchesThunk } from '@redux/reducers/startOverMatchesSlice';
import { useGameComplete } from '@screens/BracketBuilder/LeaderBoard/hooks/useGameComplete';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { ShowGlobalToast } from '@utils/toastProvider';
import {
  KotcDuprBenchPlayerProps,
  KotcDuprPoolItemProps,
  RemovePlayerInfoProps,
  UpdatedMatchesType,
} from '../../../types/common';
import useGetBracketLookupField from '@redux/hooks/useGetBracketLookupField';
import { get } from 'lodash';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import DraggableFlatList, {
  ScaleDecorator,
  NestableScrollContainer,
  NestableDraggableFlatList,
  ShadowDecorator,
} from 'react-native-draggable-flatlist';
import PlayerDragIcon from '@assets/images/playerDragIcon';
import { OptOutBodyDataType, OptOutBodyTypes } from '../BracketPools/types';
import useOptOutPlayerPool from '@redux/hooks/useOptOutPlayerPool';
import { ScrollView } from 'react-native-gesture-handler';
import { useTheme } from '@styles/theme/ThemeProvider';
import globalStyles from '@styles/globalStyles';
import RemovePlayerModal from './components/RemovePlayerModal';

export interface GameCardItemProps {
  item: UpdatedMatchesType;
  index: number;
}

interface BenchPlayerItemProps {
  item: KotcDuprBenchPlayerProps;
  getIndex: () => number | undefined;
  drag: () => void;
  isActive: boolean;
}

const KotcDuprMatches = ({
  gameDayId,
  isOrganizer,
  pickupGameInfo,
  gameId,
  setActiveTabId,
  setGameDayData,
}: MatchesListProps) => {
  const {
    loading,
    matchesPools,
    fetchPoolIdAndSize,
    dispatch,
    CancelMatch,
    UnCancelMatch,
    startAnotherKotcRound,
    fetchKotcDuprMatches,
    deletePreviousKotcRound,
    kotcDuprLoading,
    kotcDuprMatches,
    setCurrentRoundIndex,
    currentRoundIndex,
    fetchPickupGameRemovePlayerList,
  } = usePickupGames();

  const { t } = useTranslation();
  const { userData } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );
  const { theme } = useTheme();
  const styles = createKotcMatchesStyles(theme);
  const { postOptOutMatchBenchPlayer } = useOptOutPlayerPool();
  const tabScrollRef = useRef<ScrollView>(null);
  const { getScoreFormatsList, scoreFormat } = useGetBracketLookupField();
  const [openCompletedModal, setOpenCompletedModal] = useState<boolean>(false);
  const [openNewRoundModal, setOpenNewRoundModal] = useState<boolean>(false);
  const [openCompleteGameModal, setOpenCompleteGameModal] =
    useState<boolean>(false);
  const [startOverModal, setStartOverModal] = useState<boolean>(false);
  const [openCancelGameModal, setOpenCancelGameModal] =
    useState<boolean>(false);
  const [showUnCancelGameModal, setShowUnCancelGameModal] =
    useState<boolean>(false);
  const [backToRoundModal, setBackToRoundModal] = useState<boolean>(false);
  const [showSubPlayerModal, setShowSubPlayerModal] = useState<boolean>(false);
  const [showSearchPlayerModal, setShowSearchPlayerModal] =
    useState<boolean>(false);
  const [showSubstituteAlert, setShowSubstituteAlert] =
    useState<boolean>(false);
  const [outPlayerDetails, setOutPlayerDetails] = useState<
    MatchPlayerTypeProps | undefined
  >(undefined);
  const [inPlayerDetails, setInPlayerDetails] = useState<
    FriendsDataPropType | undefined
  >(undefined);
  const { getGameDayDetails, gameDayData, gameDayLoading } =
    usePickupGameDayDetail();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const cardRefs = useRef<{ show: () => void; hide: () => void } | null>(null);
  const [allGamePlayers, setAllGamePlayers] = useState<{
    match_uuid: string;
    playersList: MatchPlayerTypeProps[];
    pool_id: string;
  }>();
  const { patchGameCompleteCall } = useGameComplete();
  const matchIdRef = useRef<string>('');
  const [cancelMatchLoading, setCancelMatchLoading] = useState<boolean>(false);
  const [showErrorToast, setShowErrorToast] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [benchPlayerData, setBenchPlayerData] =
    useState<KotcDuprPoolItemProps>();
  const [showOptOutWarning, setShowOptOutWarning] = useState<boolean>(false);
  const [optOutPlayerInfo, setOptOutPlayerInfo] =
    useState<OptOutBodyDataType | null>(null);
  const [benchPlayerArray, setBenchPlayerArray] = useState<
    KotcDuprBenchPlayerProps[]
  >([]);
  const [showRemovePlayerModal, setShowRemovePlayerModal] =
    useState<boolean>(false);
  const [removePlayerList, setRemovePlayerList] = useState<
    RemovePlayerInfoProps[]
  >([]);
  const [originalPlayerList, setOriginalPlayerList] = useState<
    RemovePlayerInfoProps[]
  >([]);
  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const flatListRef = useRef<FlatList>(null);
  const flatListContainerRef = useRef<View>(null);
  const nestableScrollRef = useRef<any>(null);

  useFocusEffect(
    useCallback(() => {
      if (gameId && gameDayId) {
        getGameDayDetails(gameId, gameDayId);
        _handlePickupGameRemovePlayerList(gameDayId);
      }
    }, [gameId, gameDayId]),
  );

  useFocusEffect(
    React.useCallback(() => {
      if (!loading && !isLoading && !gameDayLoading && !kotcDuprLoading) {
        setTimeout(() => {
          tabScrollRef.current?.scrollToEnd({ animated: true });
        }, Timeout.timeoutHalfSec);
      }
    }, [loading, isLoading, gameDayLoading, kotcDuprLoading]),
  );

  useEffect(() => {
    getScoreFormatsList();
  }, []);

  useEffect(() => {
    if (gameDayData?.Status === PickupGameStatusType.MatchStarted) {
      setGameDayData && setGameDayData(gameDayData);
    }
  }, [gameDayData?.Status]);

  useEffect(() => {
    if (
      gameDayData &&
      (gameDayData?.Status === PickupGameStatusType.PoolsCreated ||
        gameDayData?.Status === PickupGameStatusType.MatchStarted ||
        gameDayData?.Status === PickupGameStatusType.GameComplete) &&
      gameDayId
    ) {
      fetchPoolIdAndSize(gameDayId);
    }
  }, [gameDayId, gameDayData?.Status]);

  useFocusEffect(
    useCallback(() => {
      if (
        (gameDayData?.Status === PickupGameStatusType.MatchStarted ||
          gameDayData?.Status === PickupGameStatusType.GameComplete) &&
        matchesPools &&
        matchesPools?.pools.length > CountInt.count0
      ) {
        fetchKotcDuprMatches(gameDayData?.UUID, true);
      }
    }, [matchesPools?.pools, gameDayData?.Status]),
  );

  const _handlePickupGameRemovePlayerList = useCallback(
    (game_day_id: string) => {
      dispatch(fetchPickupGameRemovePlayerList(game_day_id))
        .then(playerRes => {
          if (playerRes.meta.requestStatus === Status.FULLFILLED) {
            setRemovePlayerList(
              playerRes.payload?.results
                ?.system_teams as RemovePlayerInfoProps[],
            );
            setOriginalPlayerList(
              playerRes.payload?.results
                ?.system_teams as RemovePlayerInfoProps[],
            );
          }
        })
        .finally(() => {});
    },
    [dispatch],
  );

  const roundMatches = useMemo(() => {
    return get(kotcDuprMatches?.results, 'round_matches', {});
  }, [kotcDuprMatches]);

  const roundBench = useMemo(() => {
    return get(kotcDuprMatches?.results, 'round_bench', {});
  }, [kotcDuprMatches]);

  const matchesTabs = useMemo(() => {
    return Object.keys(roundMatches).map(roundKey => ({
      title: `Round ${roundKey}`,
      key: roundKey,
    }));
  }, [roundMatches]);

  const currentRoundKey = matchesTabs[currentRoundIndex]?.key;
  const currentRoundMatches = useMemo(() => {
    return roundMatches[currentRoundKey] || [];
  }, [roundMatches, currentRoundKey]);

  const currentRoundBench: KotcDuprPoolItemProps = useMemo(() => {
    return roundBench[currentRoundKey] || [];
  }, [roundBench, currentRoundKey]);

  const updateCurrentMatchesData = useMemo(() => {
    return currentRoundMatches ? updatePoolsMatches(currentRoundMatches) : [];
  }, [currentRoundMatches]);

  useEffect(() => {
    setBenchPlayerData(currentRoundBench);
    if (currentRoundBench?.system_teams) {
      setBenchPlayerArray(currentRoundBench?.system_teams?.system_teams);
    }
  }, [currentRoundBench]);

  const handleClickOutside = () => {
    cardRefs.current?.hide();
  };

  const handleChangeScore = (scoreId: string, uuid: string) => {
    const params = {
      uuid: uuid,
      score_format_id: scoreId,
    };
    dispatch(updateMatchesScoreFormat(params)).then(response => {
      if (response.meta.requestStatus === Status.FULLFILLED) {
        let successMessage = response?.payload?.message;
        ShowGlobalToast(
          successMessage as string,
          ToastEnumType.success,
          Durations.VeryHigh,
          ToastEnumType.modal,
        );
        matchesPools &&
          _handleRoundTabChange({
            tabItem: matchesPools?.pools.filter(val => val.pool_id === uuid)[
              CountInt.count0
            ],
            idx: currentRoundIndex,
          });
      }
    });
  };

  const _handleCancelGame = () => {
    setOpenCancelGameModal(false);
    if (matchIdRef.current) {
      setCancelMatchLoading(true);
      dispatch(CancelMatch(matchIdRef.current))
        .then(cancelRes => {
          if (cancelRes.meta?.requestStatus === Status.FULLFILLED) {
            let successMessage = cancelRes.payload?.message;
            ShowGlobalToast(
              successMessage,
              ToastEnumType.success,
              Durations.VeryHigh,
              ToastEnumType.modal,
            );
            matchesPools &&
              _handleRoundTabChange({
                tabItem: matchesPools?.pools.filter(
                  val => val.pool_id === matchIdRef.current,
                )[CountInt.count0],
                idx: currentRoundIndex,
              });
          }
        })
        .finally(() => setCancelMatchLoading(false));
    }
  };

  const _handleUnCancelGame = () => {
    setShowUnCancelGameModal(false);
    if (matchIdRef.current) {
      setCancelMatchLoading(true);
      dispatch(UnCancelMatch(matchIdRef.current))
        .then(uncancelRes => {
          if (uncancelRes.meta?.requestStatus === Status.FULLFILLED) {
            let successMessage = uncancelRes.payload?.message;
            ShowGlobalToast(
              successMessage,
              ToastEnumType.success,
              Durations.VeryHigh,
              ToastEnumType.modal,
            );
            matchIdRef.current = '';
            matchesPools &&
              _handleRoundTabChange({
                tabItem: matchesPools?.pools.filter(
                  val => val.pool_id === matchIdRef.current,
                )[CountInt.count0],
                idx: currentRoundIndex,
              });
          }
        })
        .finally(() => setCancelMatchLoading(false));
    }
  };

  const renderItem = ({ item, index }: GameCardItemProps) => {
    const gameType =
      gameDayData?.FormatID === CountInt.count7 ||
      gameDayData?.FormatID === CountInt.count1
        ? BracketFormatEnum.DOUBLES
        : BracketFormatEnum.SINGLES;

    const isGameCancelled =
      Number(item?.match_status) === MatchStatusEnum.COMPLETED_MATCH_STATUS &&
      Number(item?.match_completed_type) ===
        MatchCompletedEnum.CANCELED_MATCH_COMPLETED_TYPE;

    const allPlayerOfMatch = [
      item.player_one_info,
      item?.player_two_info,
      item?.player_three_info,
      item?.player_four_info,
    ];
    const twoPlayerOfMatch = [item.player_one_info, item?.player_three_info];
    const subPlayerList =
      gameType === BracketFormatEnum.DOUBLES
        ? allPlayerOfMatch
        : twoPlayerOfMatch;

    const filterScoreFormat =
      scoreFormat &&
      scoreFormat?.filter(
        val => val.score_format_id === item.score_format_uuid,
      );

    const isGameComplete =
      gameDayData?.Status === PickupGameStatusType.GameComplete;

    const warningMessage = !gameDayData?.allow_players_to_enter_score
      ? 'Labels.toast.enterScoreNotGivenAccess'
      : isGameComplete
        ? 'Labels.toast.enterScoreGameDayComplete'
        : 'Labels.toast.enterScoreWarning';

    return (
      <EditableScoreCard
        topLeftText={t('Labels.brackets.courtNumber', {
          number: item?.match_number,
        })}
        ref={cardRefs}
        matchesScoreCard
        gameType={gameType}
        onClickCancelGame={() => {
          setOpenCancelGameModal(true);
          matchIdRef.current = item?.match_uuid;
        }}
        onPressSubPlayer={() => {
          setShowSubPlayerModal(true);
          setAllGamePlayers({
            match_uuid: item?.match_uuid,
            playersList: subPlayerList,
            pool_id: item?.pool_id,
          });
        }}
        firstPlayerInfo={item?.player_one_info}
        secondPlayerInfo={item?.player_two_info}
        thirdPlayerInfo={item?.player_three_info}
        fourthPlayerInfo={item?.player_four_info}
        disabledPlayerButton
        scoreEditable={false}
        scoreFormatId={item?.score_format_uuid}
        roundScores={item?.scores}
        onPressScore={() => {
          if (
            !isOrganizer &&
            gameDayData?.allow_players_to_enter_score &&
            userData?.uuid &&
            item?.playersIds.includes(userData?.uuid) &&
            !isGameComplete
          ) {
            if (isNavigating) return; // prevent double press
            setIsNavigating(true);
            push(screens.UPDATE_GAME_SCORE, {
              matchInfo: item,
              pickupGameDetails: pickupGameInfo,
              currentTabIndex: currentRoundIndex,
              isSingleRound:
                filterScoreFormat?.[CountInt.count0]?.max_games ===
                CountInt.count1,
              gameType: gameType,
            });
            setTimeout(() => setIsNavigating(false), Timeout.timeout1Sec);
          } else if (isOrganizer) {
            if (isNavigating) return; // prevent double press
            setIsNavigating(true);
            push(screens.UPDATE_GAME_SCORE, {
              matchInfo: item,
              pickupGameDetails: pickupGameInfo,
              currentTabIndex: currentRoundIndex,
              isSingleRound:
                filterScoreFormat?.[CountInt.count0]?.max_games ===
                CountInt.count1,
              gameType: gameType,
            });
            setTimeout(() => setIsNavigating(false), Timeout.timeout1Sec);
          } else {
            ShowGlobalToast(
              warningMessage,
              ToastEnumType.notice,
              Timeout.timeout100,
              ToastEnumType.modal,
            );
          }
        }}
        disabledScoreClick={isGameCancelled}
        handleOnChangeScore={val => handleChangeScore(val, item.match_uuid)}
        isOrganizer={isOrganizer}
        showScoreFormat
        isGameComplete={
          gameDayData?.Status === PickupGameStatusType.GameComplete ||
          currentRoundIndex !== matchesTabs?.length - CountInt.count1
        }
        isGameCancelled={isGameCancelled}
        onPressUnCancel={() => {
          setShowUnCancelGameModal(true);
          matchIdRef.current = item?.match_uuid;
        }}
        isMatchComplete={
          item?.match_status == '4' && item?.match_completed_type == '5'
        }
      />
    );
  };

  const _handleSelectPlayer = (val: FriendsDataPropType) => {
    if (allGamePlayers?.playersList?.some(player => player.uuid === val.uuid)) {
      setShowSearchPlayerModal(false);
      setOutPlayerDetails(undefined);
      setTimeout(() => {
        ShowGlobalToast(
          'Labels.brackets.cannotSubstitutePlayer',
          ToastEnumType.warning,
          Timeout.timeout0,
          ToastEnumType.modal,
        );
      }, Timeout.timeout100);
    } else {
      setInPlayerDetails(val);
      setShowSearchPlayerModal(false);
      setShowSubstituteAlert(true);
    }
  };

  const _handleBlankSubstitution = () => {
    setInPlayerDetails(undefined);
    setShowSearchPlayerModal(false);
    setShowSubstituteAlert(true);
  };

  const SubstitutePlayerComponent = () => {
    let player_name = outPlayerDetails?.name.split(' ') ?? '';
    return (
      <View>
        <PlayerStatusBadge
          profileUrl={outPlayerDetails?.profile ?? ''}
          disabledTextButton={true}
          subTitle={player_name[CountInt.count1]}
          title={player_name[CountInt.count0]}
          buttonTitle="Labels.brackets.out"
          backgroundColor={Color.lightRose}
          style={styles.outPlayerStyles}
          buttonColor={Color.tomatoRed}
        />
        <Text
          fontSize={FontSizes.fontMedium3}
          style={createAndPlayStyles.willBeReplacedText}
          lineHeight={Spacing.large3}
          fontFamily={Fonts.workSansSemiBold}
          content={'Labels.brackets.willBeReplacedBy'}
        />
        <PlayerStatusBadge
          profileUrl={inPlayerDetails?.profile_picture_url ?? ''}
          disabledTextButton={true}
          subTitle={formatNumber(inPlayerDetails?.phone ?? '')}
          title={
            inPlayerDetails?.first_name ?? 'Labels.brackets.unnamedSubstitution'
          }
          buttonTitle="Labels.brackets.in"
          backgroundColor={Color.paleMintGreen}
          isBlankSubstitution={!inPlayerDetails}
          buttonColor={Color.deepGreen}
          style={styles.inPlayerStyle}
          ratings={`D: ${inPlayerDetails?.rating_doubles} S: ${inPlayerDetails?.rating_singles} SS: ${inPlayerDetails?.rating_skinny_singles}`}
          address={`${inPlayerDetails?.city ? inPlayerDetails?.city + ', ' : ''}${[inPlayerDetails?.state_abbreviation, inPlayerDetails?.country_abbreviation].filter(Boolean).join(' ')}`}
        />
      </View>
    );
  };

  const _handleRoundTabChange = ({ tabItem, idx }: SwitchTabPropsTypes) => {
    setCurrentRoundIndex(idx);
    fetchKotcDuprMatches(gameDayData?.UUID, false);
  };

  const _handleStartMatches = async () => {
    if (gameDayId && matchesPools) {
      const poolIdsWithoutBench = matchesPools?.pools
        .filter(val => !val.is_bench)
        .map(val => val.pool_id);
      setIsLoading(true);
      try {
        await dispatch(
          postCreateMatchFromPools({
            poolIds: poolIdsWithoutBench,
            gameDayId: gameDayId,
          }),
        )
          .then(res => {
            if (res.meta.requestStatus === Status.FULLFILLED) {
              getGameDayDetails(gameId, gameDayId);
              fetchKotcDuprMatches(gameDayId, true);
            }
          })
          .finally(() => setIsLoading(false));
      } catch (error) {
        sentryCaptureException(
          error,
          errorMessage.ERROR_START_MATCHES_FROM_POOLS,
        );
      } finally {
        setIsLoading(false);
      }
    }
  };
  const _handleStartOverMatches = () => {
    if (matchesPools) {
      setIsLoading(true);
      setStartOverModal(false);
      const poolIdsWithoutBench = matchesPools?.pools
        .filter(val => !val.is_bench)
        .map(val => val.pool_id);
      dispatch(
        startOverMatchesThunk({
          gameDayId: gameDayId,
          params: poolIdsWithoutBench,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            getGameDayDetails(gameId, gameDayId);
            setActiveTabId(BracketBuilderEnum.POOLS);
          }
        })
        .finally(() => setIsLoading(false));
    }
  };
  const _handleSubstituteButton = () => {
    if (inPlayerDetails?.uuid !== outPlayerDetails?.uuid) {
      let subPlayerParams = {
        match_uuid: allGamePlayers?.match_uuid,
        uuid_in: inPlayerDetails?.uuid ?? '',
        uuid_out: outPlayerDetails?.uuid,
        pool_id: allGamePlayers?.pool_id,
      };
      setCancelMatchLoading(true);
      dispatch(patchSubstitutePlayer(subPlayerParams))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            let successMessage = res.payload?.message;
            setTimeout(() => {
              ShowGlobalToast(
                successMessage,
                ToastEnumType.success,
                Durations.VeryHigh,
                ToastEnumType.modal,
              );
            }, Timeout.timeoutHalfSec);
            if (matchesPools) {
              _handleRoundTabChange({
                tabItem: matchesPools?.pools.filter(
                  val => val.pool_id === allGamePlayers?.match_uuid,
                )[CountInt.count0],
                idx: currentRoundIndex,
              });
            }
            setOutPlayerDetails(undefined);
          }
        })
        .catch(() => setCancelMatchLoading(false))
        .finally(() => setCancelMatchLoading(false));
    } else {
      setShowErrorToast(true);
    }
  };
  const _handleGameDayComplete = useCallback(
    (game_day_id: string) => {
      setIsLoading(true);
      dispatch(patchGameCompleteCall(game_day_id))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            if (gameId) {
              getGameDayDetails(gameId, game_day_id);
            }
            setActiveTabId(BracketBuilderEnum.FINAL);
          }
        })
        .finally(() => setIsLoading(false));
    },
    [dispatch],
  );
  const _handleStartNewRound = useCallback(
    (game_day_id: string) => {
      setIsLoading(true);
      dispatch(startAnotherKotcRound(game_day_id))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            if (gameId) {
              getGameDayDetails(gameId, game_day_id);
            }
            fetchKotcDuprMatches(game_day_id, false);
          }
        })
        .finally(() => setIsLoading(false));
    },
    [dispatch],
  );
  const _handleDeleteLastRound = useCallback(
    (game_day_id: string) => {
      setIsLoading(true);
      dispatch(deletePreviousKotcRound(game_day_id))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            if (gameId) {
              getGameDayDetails(gameId, game_day_id);
            }
            fetchKotcDuprMatches(game_day_id, false);
          }
        })
        .finally(() => setIsLoading(false));
    },
    [dispatch],
  );
  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      fetchKotcDuprMatches(gameDayData?.UUID, true);
      setRefreshing(false);
    }, Timeout.timeout1Sec);
  };

  const isShowBackToRound =
    matchesTabs?.length > CountInt.count1 &&
    matchesTabs?.length - CountInt.count1 === currentRoundIndex &&
    gameDayData?.Status !== PickupGameStatusType.GameComplete &&
    isOrganizer;

  const isShowRemovePlayer =
    isOrganizer && gameDayData?.Status !== PickupGameStatusType.GameComplete;

  const isAllScoresEmpty = updateCurrentMatchesData.every(match => {
    return Object.values(match.scores).every(
      score => score === CountInt.count0,
    );
  });
  const isDoublesGame = gameDayData?.FormatID == CountInt.count1 ? true : false;

  const benchRenderItem = ({
    item,
    getIndex,
    drag,
    isActive,
  }: BenchPlayerItemProps) => {
    const currentIndex = getIndex();
    const playerName1 =
      item.player_one_first_name + ' ' + item.player_one_last_name;
    const playerName2 =
      item?.player_two_first_name + ' ' + item?.player_two_last_name;
    return (
      <ShadowDecorator>
        <ScaleDecorator>
          <TouchableOpacity onLongPress={drag}>
            <View style={styles.benchPlayerViewStyle}>
              <PlayerDragIcon />
              <Text
                color={theme.colors.text}
                fontFamily={Fonts.interRegular}
                fontSize={FontSizes.fontSmall4}
                lineHeight={Spacing.large2}
                content={currentIndex + CountInt.count1}
                style={styles.benchPlayerCountText}
              />
              <View style={styles.doublePlayerBenchContainer}>
                <View style={styles.playerNameRowStyles}>
                  <Image
                    source={
                      item.player_one_profile_image
                        ? { uri: item.player_one_profile_image }
                        : CHAT_USER_DEFAULT_PIC
                    }
                    style={styles.benchPlayerProfile}
                  />
                  <Text
                    color={theme.colors.text}
                    fontFamily={Fonts.workSansMedium}
                    fontSize={FontSizes.fontSmall4}
                    lineHeight={Spacing.large2}
                    content={
                      isDoublesGame
                        ? formatPlayerName(playerName1, isDoublesGame)
                        : playerName1
                    }
                    style={styles.userNameStyle}
                    numberOfLines={CountInt.count1}
                  />
                </View>
                {isDoublesGame && (
                  <View style={styles.playerNameRowStyles}>
                    <Image
                      source={
                        item.player_one_profile_image
                          ? { uri: item.player_one_profile_image }
                          : CHAT_USER_DEFAULT_PIC
                      }
                      style={styles.benchPlayerProfile}
                    />
                    <Text
                      color={theme.colors.text}
                      fontFamily={Fonts.workSansMedium}
                      fontSize={FontSizes.fontSmall4}
                      lineHeight={Spacing.large2}
                      content={formatPlayerName(playerName2, isDoublesGame)}
                      style={styles.userNameStyle}
                      numberOfLines={CountInt.count1}
                    />
                  </View>
                )}
              </View>
              {!item?.is_opt_out &&
              isAllScoresEmpty &&
              gameDayData?.Status !== PickupGameStatusType.GameComplete &&
              matchesTabs?.length - CountInt.count1 === currentRoundIndex ? (
                <TouchableOpacity
                  activeOpacity={Opacity.opacity7}
                  onPress={() => {
                    setShowOptOutWarning(true);
                    setOptOutPlayerInfo({
                      id: item.player_one_uuid,
                      teamId: item.uuid,
                      poolId: benchPlayerData?.uuid,
                    });
                  }}
                  style={styles.optOutButton}>
                  <Text
                    lineHeight={Spacing.large2}
                    fontFamily={Fonts.workSansMedium}
                    fontSize={FontSizes.fontSmall4}
                    content={'Buttons.OPT_OUT'}
                    color={theme.colors.primary}
                  />
                </TouchableOpacity>
              ) : (
                <View style={styles.optOutButton}>
                  <Text
                    lineHeight={Spacing.large2}
                    fontFamily={Fonts.workSansMedium}
                    fontSize={FontSizes.fontSmall4}
                    content={'Labels.brackets.optedOut'}
                    color={Color.americanOrange}
                  />
                </View>
              )}
            </View>
          </TouchableOpacity>
        </ScaleDecorator>
      </ShadowDecorator>
    );
  };

  const listFooterComponent = () => {
    return benchPlayerData?.system_teams ? (
      <NestableDraggableFlatList
        ListHeaderComponent={() => (
          <Text
            fontSize={FontSizes.fontMedium3}
            fontFamily={Fonts.workSansSemiBold}
            lineHeight={Spacing.large3}
            content="Labels.brackets.bench"
            style={styles.benchTextStyle}
          />
        )}
        data={benchPlayerArray}
        onDragEnd={({ data }) => {
          setBenchPlayerArray(data);
        }}
        keyExtractor={item => item.uuid}
        renderItem={benchRenderItem}
      />
    ) : null;
  };

  const _handleOptOutBenchPlayer = useCallback(
    (params: OptOutBodyTypes) => {
      setCancelMatchLoading(true);
      dispatch(postOptOutMatchBenchPlayer(params))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            fetchKotcDuprMatches(gameDayId, false);
          }
        })
        .finally(() => setCancelMatchLoading(false));
    },
    [dispatch],
  );

  const updateRemovePlayerData = (item: RemovePlayerInfoProps) => {
    let updateData = removePlayerList.map(val =>
      val.player_one_uuid === item.player_one_uuid
        ? { ...val, is_opt_out: item?.is_opt_out ? false : true }
        : val,
    );
    setRemovePlayerList(updateData);
  };

  const _handleRemovePlayerSaveButton = useCallback(() => {
    let paramData = {
      game_day_id: gameDayId,
      teams: removePlayerList
        .filter(player => {
          const original = originalPlayerList.find(
            p => p.player_one_uuid === player.player_one_uuid,
          );
          return original && original.is_opt_out !== player.is_opt_out; // only if flipped
        })
        .map(player => ({
          team_id: player.uuid,
          is_opt_out: player.is_opt_out,
        })),
    };
    _handleOptOutBenchPlayer(paramData);
  }, [dispatch, removePlayerList, originalPlayerList]);

  const getFirstUnplayedMatchIndex = () => {
    return updateCurrentMatchesData.findIndex(item => {
      if (!item?.scores) return false;
      // 1. Check if ALL scores are 0
      const allZeroScores = Object.values(item.scores).every(
        score => Number(score) === 0,
      );
      // 2. Check if match is completed (skip these)
      const isCompleted =
        item.match_status === CountInt.count4 ||
        item.match_completed_type === CountInt.count5 ||
        item.match_completed_type === CountInt.count6;
      // Scroll to the first match where:
      // score is 0-0 AND match is NOT completed

      return allZeroScores && !isCompleted;
    });
  };

  useFocusEffect(
    useCallback(() => {
      if (
        !updateCurrentMatchesData ||
        updateCurrentMatchesData.length === CountInt.count0
      ) {
        return;
      }
      const indexToScroll = getFirstUnplayedMatchIndex();
      if (indexToScroll > CountInt.count0) {
        setTimeout(() => {
          flatListContainerRef.current?.measureLayout(
            nestableScrollRef.current,
            (x, y, width, height) => {
              const estimatedItemHeight =
                gameDayData?.FormatID === CountInt.count7 ||
                gameDayData?.FormatID === CountInt.count1
                  ? CountInt.count300
                  : CountInt.count200;
              const targetOffsetInsideList =
                indexToScroll * estimatedItemHeight;
              const totalScrollOffset = y + targetOffsetInsideList;
              nestableScrollRef.current?.scrollTo({
                y: totalScrollOffset,
                animated: true,
              });
            },
            () => {},
          );
        }, Timeout.timeoutHalfSec);
      }
    }, [updateCurrentMatchesData]),
  );

  const onScrollToIndexFailed = (info: {
    index: number;
    highestMeasuredFrameIndex: number;
    averageItemLength: number;
  }) => {
    flatListRef.current?.scrollToOffset({
      offset: info.averageItemLength * info.index,
      animated: true,
    });
  };

  return (
    <View style={globalStyles.flex1}>
      {loading || isLoading || gameDayLoading || kotcDuprLoading ? (
        <ActivityIndicatorComponent
          style={styles.indicatorBackground}
          withModal={false}
          visible={loading || isLoading || gameDayLoading || kotcDuprLoading}
        />
      ) : (
        <View style={styles.parentContainer}>
          <ActivityIndicatorComponent
            withModal={false}
            style={styles.indicatorStyle}
            visible={cancelMatchLoading}
          />
          {gameDayData?.Status === PickupGameStatusType.MatchStarted ||
          gameDayData?.Status === PickupGameStatusType.GameComplete ? (
            <>
              <NestableScrollContainer
                ref={nestableScrollRef}
                style={styles.container}
                showsVerticalScrollIndicator={false}
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                  />
                }>
                <TouchableWithoutFeedback onPress={handleClickOutside}>
                  <View>
                    {isOrganizer &&
                      gameDayData?.Status !==
                        PickupGameStatusType.GameComplete && (
                        <View style={styles.startMatchContainer}>
                          <Text
                            content={t('Labels.brackets.matchesRemaining', {
                              totalMatches: kotcDuprMatches?.remaining_matches,
                            })}
                            style={styles.remainMatch}
                          />
                          <TouchableOpacity
                            onPress={() => setStartOverModal(true)}
                            style={styles.startOverContainer}>
                            <Text
                              content={'Labels.brackets.startOver'}
                              fontFamily={Fonts.workSansMedium}
                              fontSize={FontSizes.fontMedium1}
                              style={styles.startOverText}
                            />
                            <View style={styles.refreshIconView}>
                              <RefreshIcon color={theme.colors.iconColor} />
                            </View>
                          </TouchableOpacity>
                        </View>
                      )}
                    <View style={styles.buttonRowContainer}>
                      {isShowBackToRound && (
                        <TouchableOpacity
                          onPress={() => setBackToRoundModal(true)}
                          style={[
                            styles.startOverContainer,
                            styles.backRoundButton,
                          ]}>
                          <Text
                            content={t('Labels.brackets.backRound', {
                              previousRound:
                                matchesTabs?.length - CountInt.count1,
                            })}
                            fontFamily={Fonts.workSansMedium}
                            fontSize={FontSizes.fontMedium1}
                            style={styles.startOverText}
                          />
                        </TouchableOpacity>
                      )}
                      {isShowRemovePlayer && isAllScoresEmpty && (
                        <TouchableOpacity
                          onPress={() => setShowRemovePlayerModal(true)}
                          style={styles.removePlayerButton}>
                          <Text
                            content={'Buttons.REMOVE_PLAYER'}
                            fontFamily={Fonts.workSansMedium}
                            fontSize={FontSizes.fontMedium1}
                            style={styles.startOverText}
                          />
                        </TouchableOpacity>
                      )}
                    </View>

                    {matchesTabs && (
                      <View style={styles.roundHeaderContainer}>
                        <ScrollView
                          ref={tabScrollRef}
                          showsHorizontalScrollIndicator={false}
                          horizontal
                          style={styles.roundsRow}>
                          {matchesTabs?.map((round, index) => (
                            <TouchableOpacity
                              key={index}
                              style={[
                                styles.roundsView,
                                index === currentRoundIndex &&
                                  styles.bottomBorder,
                              ]}
                              onPress={() => {
                                setCurrentRoundIndex(index);
                              }}>
                              <Text
                                content={round?.title}
                                fontFamily={Fonts.workSansMedium}
                                fontSize={FontSizes.fontMedium1}
                                style={[
                                  styles.roundText,
                                  index === currentRoundIndex
                                    ? styles.roundActive
                                    : styles.roundInactive,
                                ]}
                              />
                            </TouchableOpacity>
                          ))}
                        </ScrollView>
                      </View>
                    )}
                    <View ref={flatListContainerRef}>
                      <FlatList
                        ref={flatListRef}
                        data={updateCurrentMatchesData}
                        extraData={updateCurrentMatchesData}
                        renderItem={renderItem}
                        scrollEnabled={false}
                        keyExtractor={(_, index) => index?.toString()}
                        contentContainerStyle={
                          styles.matchesListContentContainer
                        }
                        ListFooterComponent={listFooterComponent}
                        onScrollToIndexFailed={onScrollToIndexFailed}
                      />
                    </View>
                  </View>
                </TouchableWithoutFeedback>
              </NestableScrollContainer>
            </>
          ) : (
            <>
              {gameDayData && (
                <View style={styles.groupCreatedMatchesText}>
                  <Text
                    fontFamily={Fonts.interRegular}
                    fontSize={FontSizes.fontMedium1}
                    content={
                      isOrganizer &&
                      gameDayData?.Status === PickupGameStatusType.PoolsCreated
                        ? 'Labels.brackets.courtsCreatedClickToStart'
                        : 'Labels.brackets.matchesNotStarted'
                    }
                    lineHeight={Spacing.large2}
                  />
                </View>
              )}
              {isOrganizer &&
                gameDayData?.Status === PickupGameStatusType.PoolsCreated && (
                  <Button
                    onPress={_handleStartMatches}
                    activeOpacity={Opacity.opacity7}
                    color={Color.chineseBlack}
                    title={'Buttons.START_MATCHES'}
                    role={ButtonRole.primary}
                    style={styles.startMatchesButton}
                  />
                )}
            </>
          )}
          {isOrganizer &&
            gameDayData?.Status === PickupGameStatusType.MatchStarted &&
            currentRoundIndex === matchesTabs?.length - CountInt.count1 && (
              <Button
                onPress={() => {
                  setOpenCompletedModal(true);
                }}
                activeOpacity={Opacity.opacity7}
                color={Color.chineseBlack}
                title={'Buttons.COMPLETE'}
                role={ButtonRole.primary}
                style={styles.completeButtonStyle}
                width={Percentages.hundred}
              />
            )}
        </View>
      )}
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={startOverModal}
        onPressFilledButton={_handleStartOverMatches} // call start over api here with pool ids
        onPressTransparentButton={() => setStartOverModal(false)}
        setSheetVisible={setStartOverModal}
        content={'Labels.brackets.deleteAllRoundsDescription'}
        contentStyle={styles.whatWouldYouTextStyle}
        blurBackgroundColor={Color.transparentGrey90Per}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openCancelGameModal}
        setSheetVisible={setOpenCancelGameModal}
        content={'Labels.brackets.cancelGameDesc'}
        onPressFilledButton={() => {
          setTimeout(() => {
            _handleCancelGame();
          }, Timeout.timeout100);
        }}
        onPressTransparentButton={() => {
          setOpenCancelGameModal(false);
          matchIdRef.current = '';
        }}
        blurBackgroundColor={Color.transparentGrey90Per}
        contentStyle={styles.whatWouldYouTextStyle}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={showUnCancelGameModal}
        setSheetVisible={setShowUnCancelGameModal}
        content={'Labels.brackets.uncancelGameDes'}
        onPressFilledButton={() => {
          setTimeout(() => {
            _handleUnCancelGame();
          }, Timeout.timeout100);
        }}
        onPressTransparentButton={() => {
          setShowUnCancelGameModal(false);
          matchIdRef.current = '';
        }}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={backToRoundModal}
        setSheetVisible={setBackToRoundModal}
        content={t('Labels.brackets.deleteAllMatchesRound', {
          roundFrom: matchesTabs.length,
          roundTo: matchesTabs.length - CountInt.count1,
        })}
        onPressFilledButton={() => {
          setBackToRoundModal(false);
          setTimeout(() => {
            _handleDeleteLastRound(gameDayData?.UUID);
          }, Timeout.timeout1Sec);
        }}
        onPressTransparentButton={() => setBackToRoundModal(false)}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openCompletedModal}
        setSheetVisible={setOpenCompletedModal}
        content={'Labels.brackets.whatWouldYouLike'}
        onPressFilledButton={() => {
          setOpenCompletedModal(false);
          setOpenNewRoundModal(true);
        }}
        onPressTransparentButton={() => {
          setOpenCompletedModal(false);
          setOpenCompleteGameModal(true);
        }}
        filledButtonTitle={'Labels.brackets.completeStartNewRound'}
        transparentButtonTitle={'Labels.brackets.completeGameDay'}
        buttonDirection={FlexDirection.column}
        blurBackgroundColor={Color.transparentGrey90Per}
        contentStyle={styles.whatWouldYouTextStyle}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openNewRoundModal}
        setSheetVisible={setOpenNewRoundModal}
        content={'Labels.brackets.startNewRoundAlertMessage'}
        onPressFilledButton={() => {
          setOpenNewRoundModal(false);
          setTimeout(() => {
            _handleStartNewRound(gameDayData?.UUID);
          }, Timeout.timeout150);
        }}
        onPressTransparentButton={() => setOpenNewRoundModal(false)}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openCompleteGameModal}
        setSheetVisible={setOpenCompleteGameModal}
        content={'Labels.brackets.completeGameDayAlertMessage'}
        onPressFilledButton={() => {
          setOpenCompleteGameModal(false);
          setTimeout(() => {
            _handleGameDayComplete(gameDayId);
          }, Timeout.timeout100);
        }}
        contentStyle={styles.whatWouldYouTextStyle}
        onPressTransparentButton={() => setOpenCompleteGameModal(false)}
        blurBackgroundColor={Color.transparentGrey90Per}
      />
      <SubPlayerModal
        data={allGamePlayers}
        onRequestClose={() => {
          setShowSubPlayerModal(false);
          setOutPlayerDetails(undefined);
        }}
        isVisible={showSubPlayerModal}
        selectedPlayer={outPlayerDetails}
        onPressItem={val => {
          setOutPlayerDetails(val);
          setShowSubPlayerModal(false);
          setShowSearchPlayerModal(true);
        }}
      />
      <PlayerSearchModal
        onPressArrowLeft={() => {
          setShowSearchPlayerModal(false);
          setOutPlayerDetails(undefined);
        }}
        onPressUser={_handleSelectPlayer}
        isVisible={showSearchPlayerModal}
        isMultiSelect={false}
        subPlayerDetails={outPlayerDetails}
        onPressBlankSubstitution={_handleBlankSubstitution}
      />
      <CommonAlertModal
        content={''}
        setSheetVisible={() => {
          setShowSubstituteAlert(false);
          setOutPlayerDetails(undefined);
          setInPlayerDetails(undefined);
        }}
        isSheetVisible={showSubstituteAlert}
        showBlurBackground
        onPressFilledButton={() => {
          setShowSubstituteAlert(false);
          setTimeout(() => {
            _handleSubstituteButton();
          }, Timeout.timeout100);
        }}
        onPressTransparentButton={() => {
          setShowSubstituteAlert(false);
          setOutPlayerDetails(undefined);
          setInPlayerDetails(undefined);
        }}
        filledButtonTitle={'Buttons.CONTINUE'}
        hideTextContent={true}
        transparentButtonTitle={'Buttons.CANCEL'}
        isShowToast={showErrorToast}
        onToastHide={() => setShowErrorToast(false)}
        toastMessage={{
          message: 'Alert.samePlayerAlert',
          type: ToastEnumType.error,
          duration: Timeout.timeout2Sec,
        }}>
        <SubstitutePlayerComponent />
      </CommonAlertModal>
      <CommonAlertModal
        isSheetVisible={showOptOutWarning}
        setSheetVisible={setShowOptOutWarning}
        content="Alert.optOutFrommatches"
        filledButtonTitle="Buttons.CONFIRM"
        transparentButtonTitle="Buttons.CANCEL"
        showBlurBackground={true}
        onPressFilledButton={() => {
          setShowOptOutWarning(false);
          setTimeout(() => {
            if (optOutPlayerInfo && gameDayId) {
              const data = {
                teams: [
                  {
                    team_id: optOutPlayerInfo?.teamId,
                    is_opt_out: true,
                  },
                ],
                game_day_id: gameDayId,
              };
              _handleOptOutBenchPlayer(data);
            }
          }, Timeout.timeout150);
        }}
        onPressTransparentButton={() => {
          setShowOptOutWarning(false);
          setOptOutPlayerInfo(null);
        }}
      />
      <RemovePlayerModal
        showBlurBackground
        onRequestClose={() => setShowRemovePlayerModal(false)}
        isVisible={showRemovePlayerModal}
        data={removePlayerList}
        onPressCancelButton={() => setShowRemovePlayerModal(false)}
        onPressSaveButton={() => {
          setShowRemovePlayerModal(false);
          setTimeout(() => {
            _handleRemovePlayerSaveButton();
          }, Timeout.timeout150);
        }}
        onPressToggle={toggleVal => {
          updateRemovePlayerData(toggleVal);
        }}
      />
    </View>
  );
};

export default KotcDuprMatches;
