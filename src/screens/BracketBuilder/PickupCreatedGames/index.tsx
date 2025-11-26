import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { get } from 'lodash';
import moment from 'moment';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import TabWithIconAndCalendar from '@components/BracketBuilder/UI/Game/TabWithIconAndCalendar';
import {
  RouteProp,
  useNavigation,
  useNavigationState,
  useRoute,
} from '@react-navigation/native';
import {
  BracketBuilderEnum,
  DirectionEnum,
  PickupGameStatusType,
  Status,
  UserStatus,
} from '@enums/ENUM';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import {
  Color,
  CountInt,
  DateFormat,
  Durations,
  Fonts,
  FontSizes,
  IconSize,
  Opacity,
  pickupGameTabs,
  Spacing,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import { DetailsIcon, PencilCircleIcon } from '@assets/images';
import { goBack, navigate, navigationRef, pop, push } from '@utils/navUtils';
import {
  getSingleGameDayDetails,
  setActiveMatchPoolIndex,
} from '@redux/reducers/bracketsSlice';
import {
  GAME_DAY_DETAILS,
  PICKUP_CREATED_GAMES,
  BRACKET_INVITE_PLAYERS,
  INVITE_FRIENDS_TAB,
  GAME_DETAILS,
  UPDATE_GAME_SCORE,
  ORGANIZE_PLAY_SETTING,
  CONNECT_PARTNERS,
  BRACKET_PICKUP_PICKLEBALL,
} from '@constants/screens';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { createGameInfoStyles } from '../GameDetails/styles';
import { GetPickupGameTypes } from '../../../types/common';
import { tabsWithRoundRobin } from '../../../data/DummyDataList';
import { GameDayTypeProps, PickupCreatedGamesParams, TabId } from '../types';
import BracketPools from '../BracketPools';
import LeaderBoard from '../LeaderBoard';
import GamesCreated from '../GameCreated';
import BracketCourtList from '../KingOfCourt/BracketCourtList';
import MatchesList from '../KingOfCourt/MatchesList';
import FinalStandings from '../FinalStandings';
import Header from '@components/Header';
import { createPickupGameStyles } from './styles';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import KotcDuprMatches from '../KotcDuprMatches';
import { useTheme } from '@styles/theme/ThemeProvider';
import EmptyListComponent from '../Invite/components/EmptyComponent';
import { t } from 'i18next';
import { ShowGlobalToast } from '@utils/toastProvider';
import Text from '@components/Text';

const PickupCreatedGames = () => {
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<{ params: PickupCreatedGamesParams }, 'params'>>();
  const { gameId, isOrganiser = false, gameDayId, routeFrom } = route.params;
  const { getPickupGameData, pickupGameData, dispatch } =
    useGetPickupGameDetails();

  const { theme } = useTheme();
  const styles = createPickupGameStyles(theme);
  const GameInfoStyles = createGameInfoStyles(theme);

  const [activeTabId, setActiveTabId] = useState<TabId>(
    BracketBuilderEnum.PLAYERS,
  );
  const [activeGameDayData, setActiveGameDayData] =
    useState<GameDayTypeProps>();
  const [playingPlayerCount, setPlayerPlayingCount] = useState<number>(0);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [filterRoundRobinTabs, setFilteredRoundRobinTabs] = useState<
    {
      id: string;
      label: string;
      icon: ReactNode;
    }[]
  >();

  const prevStatusRef = useRef<string | null>(null);
  const prevPlayerCountRef = useRef<number | null>(null);
  const currentRouteName = useNavigationState(state => {
    const route = state.routes[state.index];
    return route.name;
  });
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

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
    if (gameDayId && gameId) {
      getPickupGameData(gameId);
      _handleSingleGameDayDetails(gameDayId, gameId, true);
    }
  }, [gameDayId, gameId]);

  useEffect(() => {
    if (activeTabId === BracketBuilderEnum.POOLS) {
      navigation.setParams({ gestureEnabled: false });
    } else {
      navigation.setParams({ gestureEnabled: true });
    }
  }, [activeTabId]);

  useEffect(() => {
    const currentGameDayId = activeGameDayData?.UUID;
    const pickupGameId = activeGameDayData?.PickupGameUUID;
    const shouldPoll =
      currentRouteName !== BRACKET_INVITE_PLAYERS &&
      currentRouteName !== UPDATE_GAME_SCORE &&
      activeGameDayData?.Status !== PickupGameStatusType.GameComplete &&
      currentGameDayId &&
      pickupGameId;
    if (!shouldPoll) {
      return;
    }
    let isCancelled = false;
    const polling = async () => {
      try {
        const res = await dispatch(
          getSingleGameDayDetails({
            gameDayId: currentGameDayId,
            gameId: pickupGameId,
          }),
        );
        if (res.meta.requestStatus === Status.FULLFILLED && !isCancelled) {
          const response = res.payload as GameDayTypeProps;
          const newStatus = response.Status;
          const newPlayerCount = response.player_count;
          if (
            prevStatusRef.current !== newStatus ||
            prevPlayerCountRef.current !== newPlayerCount
          ) {
            prevStatusRef.current = newStatus;
            prevPlayerCountRef.current = newPlayerCount;
            setActiveGameDayData(response);
            getFilteredTabs(response);
          }
        }
      } catch (error) {
        console.error('Polling error:', error);
      }
      if (!isCancelled) {
        setTimeout(polling, Timeout.timeout5Sec);
      }
    };
    polling();
    return () => {
      isCancelled = true;
    };
  }, [
    currentRouteName,
    activeGameDayData?.UUID,
    activeGameDayData?.PickupGameUUID,
    activeGameDayData?.Status,
  ]);

  useEffect(() => {
    if (activeGameDayData?.Status === PickupGameStatusType.GameComplete) {
      setActiveTabId(BracketBuilderEnum.FINAL);
    } else if (
      activeGameDayData?.Status === PickupGameStatusType.MatchStarted
    ) {
      setActiveTabId(BracketBuilderEnum.MATCHES);
    } else if (
      (activeGameDayData?.Status === PickupGameStatusType.OptIn ||
        activeGameDayData?.Status === PickupGameStatusType.PoolsCreated) &&
      !isOrganiser &&
      !userData?.role_permissions?.GAME_MAKER_ADMIN
    ) {
      setActiveTabId(BracketBuilderEnum.PLAYERS);
    } else if (activeGameDayData?.Status === PickupGameStatusType.GameDefault) {
      setActiveTabId(BracketBuilderEnum.PLAYERS);
    }
  }, [activeGameDayData?.Status]);

  const _handleSingleGameDayDetails = useCallback(
    (game_day_id: string, game_id: string, showLoading: boolean) => {
      setIsLoading(showLoading);
      dispatch(
        getSingleGameDayDetails({
          gameDayId: game_day_id,
          gameId: game_id,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            let response = res.payload as GameDayTypeProps;
            setActiveGameDayData(response);
            getFilteredTabs(response);
          }
        })
        .finally(() => setIsLoading(false));
    },
    [dispatch],
  );

  const switchGameDay = (
    direction: DirectionEnum.PREV | DirectionEnum.NEXT,
  ) => {
    if (!activeGameDayData) {
      return;
    }
    if (!pickupGameInfo) {
      return;
    }
    const currentIndex = allGameDays.findIndex(
      day => day.uuid === activeGameDayData?.UUID,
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

  const handleTabPress = (tabId: TabId) => {
    setActiveTabId(tabId);
    dispatch(setActiveMatchPoolIndex(CountInt.count0));
  };

  const isKotcDuprMatch =
    activeGameDayData?.GameFormatId === CountInt.count2 ||
    activeGameDayData?.GameFormatId === CountInt.count1;

  const renderTabContent = () => {
    switch (activeTabId) {
      case BracketBuilderEnum.PLAYERS:
        return (
          <GamesCreated
            isGameAccepted={
              activeGameDayData?.user_status != UserStatus.PENDING
            }
            isInviteEnable={
              activeGameDayData?.user_status == UserStatus.ACCEPTED &&
              pickupGameData?.pickup_game?.allow_players_to_invite_others
            }
            isOrganizer={
              isOrganiser || userData?.role_permissions?.GAME_MAKER_ADMIN
            }
            gameDayData={activeGameDayData}
            isPrivateGame={pickupGameData?.pickup_game.set_private}
            isRepeated={
              pickupGameData?.pickup_game.repeated ===
              BracketBuilderEnum.REPEAT_NEVER
                ? false
                : true
            }
            playerPlayingCount={setPlayerPlayingCount}
          />
        );
      case BracketBuilderEnum.POOLS:
        if (
          activeGameDayData?.GameFormatId === CountInt.count2 ||
          activeGameDayData?.GameFormatId === CountInt.count1
        ) {
          return (
            <BracketPools
              gameFormatId={activeGameDayData?.GameFormatId}
              gameId={gameId}
              gameDayId={activeGameDayData?.UUID}
              setGameDayData={setActiveGameDayData}
              gameFormatTypeId={activeGameDayData?.FormatID}
            />
          );
        } else {
          return (
            <BracketCourtList
              gameFormatId={activeGameDayData?.GameFormatId}
              gameId={gameId}
              gameDayId={activeGameDayData?.UUID}
              setGameDayData={setActiveGameDayData}
              gameFormatTypeId={activeGameDayData?.FormatID}
            />
          );
        }
      case BracketBuilderEnum.MATCHES:
        if (
          activeGameDayData?.GameFormatId === CountInt.count2 ||
          activeGameDayData?.GameFormatId === CountInt.count1
        ) {
          return (
            <MatchesList
              pickupGameInfo={pickupGameData}
              isOrganizer={
                isOrganiser || userData?.role_permissions?.GAME_MAKER_ADMIN
              }
              gameDayId={activeGameDayData?.UUID}
              gameId={gameId}
              setActiveTabId={setActiveTabId}
              setGameDayData={setActiveGameDayData}
            />
          );
        } else {
          return (
            <KotcDuprMatches
              pickupGameInfo={pickupGameData}
              isOrganizer={
                isOrganiser || userData?.role_permissions?.GAME_MAKER_ADMIN
              }
              gameDayId={activeGameDayData?.UUID}
              gameId={gameId}
              setActiveTabId={setActiveTabId}
              setGameDayData={setActiveGameDayData}
            />
          );
        }
      case BracketBuilderEnum.STATS:
        return (
          <LeaderBoard
            gameDayId={activeGameDayData?.UUID}
            isOrganizer={
              isOrganiser || userData?.role_permissions?.GAME_MAKER_ADMIN
            }
            gameId={gameId}
            setActiveTabId={setActiveTabId}
          />
        );
      case BracketBuilderEnum.FINAL:
        return (
          <FinalStandings
            isOrganizer={
              isOrganiser || userData?.role_permissions?.GAME_MAKER_ADMIN
            }
            gameDayId={activeGameDayData?.UUID}
            gameId={gameId}
            isKotcDuprMatch={isKotcDuprMatch}
            setActiveTabId={setActiveTabId}
          />
        );
      default:
        return null;
    }
  };

  const onPressDate = () => {
    push(GAME_DAY_DETAILS, {
      gameName: pickupGameData?.pickup_game.name,
      gameId: gameId,
      isOrganizer: isOrganiser || userData?.role_permissions?.GAME_MAKER_ADMIN,
      routeFrom: PICKUP_CREATED_GAMES,
    });
  };

  const getFilteredTabs = (currentGameDayInfo?: GameDayTypeProps) => {
    if (!currentGameDayInfo?.Status) {
      return;
    }

    const isAdmin = isOrganiser || userData?.role_permissions?.GAME_MAKER_ADMIN;
    let filteredTabs = [...tabsWithRoundRobin];
    const status = currentGameDayInfo.Status;
    const isScrambleMatch =
      currentGameDayInfo?.GameFormatId === CountInt.count2 ||
      currentGameDayInfo?.GameFormatId === CountInt.count1;

    const excludeTabs = (tabsToRemove: string[]) => {
      filteredTabs = filteredTabs.filter(tab => !tabsToRemove.includes(tab.id));
    };
    const relabelFinalToLeaderboard = () => {
      filteredTabs = filteredTabs.map(tab =>
        tab.id === pickupGameTabs.final
          ? { ...tab, label: 'Labels.brackets.leaderBoard' }
          : tab,
      );
    };
    if (isAdmin) {
      switch (status) {
        case PickupGameStatusType.GameDefault:
          excludeTabs([
            pickupGameTabs.matches,
            pickupGameTabs.stats,
            pickupGameTabs.final,
          ]);
          break;
        case PickupGameStatusType.OptIn:
        case PickupGameStatusType.PoolsCreated:
          excludeTabs([pickupGameTabs.stats, pickupGameTabs.final]);
          break;
        case PickupGameStatusType.MatchStarted:
          if (!isScrambleMatch) {
            excludeTabs([
              pickupGameTabs.players,
              pickupGameTabs.pools,
              pickupGameTabs.stats,
            ]);
            relabelFinalToLeaderboard();
          } else {
            excludeTabs([
              pickupGameTabs.players,
              pickupGameTabs.pools,
              pickupGameTabs.final,
            ]);
          }
          break;
        case PickupGameStatusType.GameComplete:
          if (!isScrambleMatch) {
            excludeTabs([
              pickupGameTabs.pools,
              pickupGameTabs.players,
              pickupGameTabs.stats,
            ]);
          } else {
            excludeTabs([pickupGameTabs.pools, pickupGameTabs.players]);
          }
          break;
      }
    } else {
      if (status === PickupGameStatusType.GameDefault) {
        const baseTabs = [
          pickupGameTabs.matches,
          pickupGameTabs.stats,
          pickupGameTabs.pools,
          pickupGameTabs.final,
        ];
        excludeTabs(baseTabs);
      }
      if (
        status === PickupGameStatusType.OptIn ||
        status === PickupGameStatusType.PoolsCreated
      ) {
        excludeTabs([
          pickupGameTabs.matches,
          pickupGameTabs.stats,
          pickupGameTabs.pools,
          pickupGameTabs.final,
        ]);
      }
      if (status === PickupGameStatusType.MatchStarted) {
        if (!isScrambleMatch) {
          excludeTabs([
            pickupGameTabs.players,
            pickupGameTabs.pools,
            pickupGameTabs.invite,
            pickupGameTabs.stats,
          ]);
          relabelFinalToLeaderboard();
        } else {
          excludeTabs([
            pickupGameTabs.players,
            pickupGameTabs.pools,
            pickupGameTabs.final,
          ]);
        }
      }
      if (status === PickupGameStatusType.GameComplete) {
        if (!isScrambleMatch) {
          excludeTabs([
            pickupGameTabs.pools,
            pickupGameTabs.players,
            pickupGameTabs.stats,
          ]);
        } else {
          excludeTabs([pickupGameTabs.pools, pickupGameTabs.players]);
        }
      }
    }
    setFilteredRoundRobinTabs(filteredTabs);
  };

  const isGameDayCompleted =
    activeGameDayData?.Status === PickupGameStatusType.GameComplete;
  const isGameDayStarted =
    activeGameDayData?.Status === PickupGameStatusType.MatchStarted;
  const isGameOptInOrCreated =
    activeGameDayData?.Status === PickupGameStatusType.OptIn ||
    activeGameDayData?.Status === PickupGameStatusType.PoolsCreated;
  const isRepeatedGame =
    pickupGameInfo?.repeated === BracketBuilderEnum.REPEAT_NEVER ? false : true;

  const renderOtherIcon = () => {
    if (
      (isOrganiser || userData?.role_permissions?.GAME_MAKER_ADMIN) &&
      !isGameDayCompleted &&
      !isGameDayStarted &&
      !isGameOptInOrCreated
    ) {
      return (
        <PencilCircleIcon
          style={styles.editIconStyles}
          height={IconSize.xlarge1}
          width={IconSize.xlarge1}
        />
      );
    } else {
      null;
    }
  };

  const _handleHeaderRightIcon = useCallback(() => {
    if (pickupGameInfo?.category_id === CountInt.count1) {
      navigate(GAME_DETAILS, {
        gameDayId: activeGameDayData?.UUID,
        gameId: activeGameDayData?.PickupGameUUID,
        isOrganizer:
          isOrganiser || userData?.role_permissions?.GAME_MAKER_ADMIN,
        routeFrom: routeFrom,
      });
    }
  }, [
    pickupGameInfo?.category_id,
    navigate,
    isOrganiser,
    gameId,
    routeFrom,
    activeGameDayData?.UUID,
    activeGameDayData?.PickupGameUUID,
  ]);

  const _handleEditOrganizePlay = useCallback(() => {
    if (pickupGameInfo?.category_id === CountInt.count1) {
      navigate(ORGANIZE_PLAY_SETTING, {
        gameId: activeGameDayData?.PickupGameUUID,
        gameDayId: activeGameDayData?.UUID,
        isEdit: true,
      });
    }
  }, [
    navigate,
    pickupGameInfo?.category_id,
    activeGameDayData?.UUID,
    activeGameDayData?.PickupGameUUID,
  ]);

  return (
    <CommonSafeAreaView>
      {isLoading || !filterRoundRobinTabs ? (
        <ActivityIndicatorComponent
          visible={isLoading || !filterRoundRobinTabs}
        />
      ) : (
        <View style={styles.parentContainer}>
          <Header
            goBack={() => {
              routeFrom === ORGANIZE_PLAY_SETTING ? pop(2) : goBack();
            }}
            containerStyle={[
              styles.headerStyle,
              (activeTabId === BracketBuilderEnum.STATS ||
                activeTabId === BracketBuilderEnum.FINAL) &&
                styles.topHeaderContainer,
            ]}
            titleStyle={GameInfoStyles.backTitleStyle}
            title="Buttons.BACK"
            rightElement={
              <TouchableOpacity
                onPress={() =>
                  navigate(BRACKET_PICKUP_PICKLEBALL, {
                    screen: GAME_DETAILS,
                    params: {
                      gameId: gameId,
                      isOrganizer: isOrganiser,
                      gameDayId: gameDayId,
                    },
                  })
                }>
                <DetailsIcon
                  pathStroke={theme.colors.background}
                  rectFill={theme.colors.primary}
                />
              </TouchableOpacity>
            }
            otherElement={renderOtherIcon()}
            disabledHeaderRight={false}
            activeOpacity={Opacity.opacity8}
            onPressRightText={_handleHeaderRightIcon}
            onPressOtherElement={_handleEditOrganizePlay}
          />
          <View
            style={[
              styles.myGameContainer,
              (activeTabId === BracketBuilderEnum.STATS ||
                activeTabId === BracketBuilderEnum.FINAL) &&
                styles.leaderBoardContainer,
            ]}>
            <TabWithIconAndCalendar
              onPressInvite={() =>
                push(BRACKET_INVITE_PLAYERS, {
                  initialTab: INVITE_FRIENDS_TAB,
                  gameId: gameId,
                  gameDayId: gameDayId,
                })
              }
              isCountInDuprRatings={activeGameDayData?.CountInDuprRatings}
              containerStyle={[
                styles.tabContainer,
                (activeTabId === BracketBuilderEnum.STATS ||
                  activeTabId === BracketBuilderEnum.FINAL) &&
                  styles.headerContainerStyle,
              ]}
              datetime={moment(activeGameDayData?.StartTime).format(
                DateFormat.ddd_MMM_DD_h_MM_A,
              )}
              onPressDate={onPressDate}
              // Temporary commented
              // tabs={
              //   gameFormatId == CountInt.count2 || gameFormatId == CountInt.count1
              //     ? filterRoundRobinTabs
              //     : tabsWithKingOfCourt
              // }
              tabs={filterRoundRobinTabs}
              gameFormatId={activeGameDayData?.GameFormatId}
              onTabPress={handleTabPress}
              activeTabId={activeTabId}
              disabled={
                pickupGameData
                  ? pickupGameData?.pickup_game?.repeated ===
                    BracketBuilderEnum.REPEAT_NEVER
                  : true
              }
              onPressLeftArrow={() => switchGameDay(DirectionEnum.PREV)}
              onPressRightArrow={() => switchGameDay(DirectionEnum.NEXT)}
              disabledLeftArrow={
                activeGameDayData?.UUID === allGameDays[CountInt.count0]?.uuid
              }
              disabledRightArrow={
                activeGameDayData?.UUID ===
                allGameDays[allGameDays.length - CountInt.count1]?.uuid
              }
              isOptIn={
                activeGameDayData?.Status == PickupGameStatusType.GameDefault
              }
              poolsCreated={
                activeGameDayData?.Status == PickupGameStatusType.PoolsCreated
              }
              isOrganiser={
                isOrganiser || userData?.role_permissions?.GAME_MAKER_ADMIN
              }
              playerCount={activeGameDayData?.player_count}
              hideTabs={
                activeGameDayData?.Status ===
                  PickupGameStatusType.gameCreated ||
                activeGameDayData?.Status === PickupGameStatusType.gameCancelled
              }
              isShowConnectPartner={
                activeGameDayData?.FormatID === CountInt.count1
              }
              onPressConnectPartner={() => {
                if (playingPlayerCount >= 2) {
                  navigate(CONNECT_PARTNERS, {
                    gameDayId: activeGameDayData?.UUID,
                    gameId: activeGameDayData?.PickupGameUUID,
                    formatID: activeGameDayData?.FormatID,
                    playerGroupId: activeGameDayData?.player_group_id,
                  });
                } else {
                  ShowGlobalToast(
                    'Alert.minimumPlayerRequired',
                    ToastEnumType.error,
                    Durations.Low,
                    ToastEnumType.modal,
                  );
                }
              }}
            />
            {activeGameDayData?.Status === PickupGameStatusType.gameCreated ? (
              <EmptyListComponent
                text={`${t('Labels.brackets.gameNotOrganized')}`}
              />
            ) : activeGameDayData?.Status ===
              PickupGameStatusType.gameCancelled ? (
              <View
                style={[
                  GameInfoStyles.cancelledGameContainer,
                  {
                    marginHorizontal: Spacing.large3,
                  },
                ]}>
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
            ) : (
              renderTabContent()
            )}
          </View>
        </View>
      )}
    </CommonSafeAreaView>
  );
};

export default PickupCreatedGames;
