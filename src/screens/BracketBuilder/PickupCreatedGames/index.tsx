import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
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
  BracketFormatEnum,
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
  Opacity,
  pickupGameTabs,
  Spacing,
  Timeout,
} from '@constants/common';
import { DetailsIcon, PencilCircleIcon } from '@assets/images';
import { goBack, navigate, pop, push } from '@utils/navUtils';
import {
  getSingleGameDayDetails,
  setActiveMatchPoolIndex,
} from '@redux/reducers/bracketsSlice';
import {
  SCRAMBLE_BASIC_INFO,
  GAME_DAY_DETAILS,
  PICKUP_CREATED_GAMES,
  BRACKET_INVITE_PLAYERS,
  INVITE_FRIENDS_TAB,
  INVITE_PLAYERS_TAB,
  CREATE_AND_PLAY,
  GAME_DETAILS,
} from '@constants/screens';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { GameInfoStyles } from '../GameDetails/styles';
import { GetPickupGameTypes } from '../../../types/common';
import { tabsWithRoundRobin } from '../../../data/DummyDataList';
import { bracketBuilderStyles } from '../styles';
import { GameDayTypeProps, PickupCreatedGamesParams, TabId } from '../types';
import BracketPools from '../BracketPools';
import LeaderBoard from '../LeaderBoard';
import GamesCreated from '../GameCreated';
import BracketCourtList from '../KingOfCourt/BracketCourtList';
import MatchesList from '../KingOfCourt/MatchesList';
import FinalStandings from '../FinalStandings';
import Header from '@components/Header';
import { styles } from './styles';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import KotcDuprMatches from '../KotcDuprMatches';

const PickupCreatedGames = () => {
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<{ params: PickupCreatedGamesParams }, 'params'>>();
  const {
    gameId,
    isOrganiser = false,
    gameFormatId,
    gameDayId,
    routeFrom,
  } = route.params;
  const { getPickupGameData, pickupGameData, dispatch } =
    useGetPickupGameDetails();

  useEffect(() => {
    if (gameId) {
      getPickupGameData(gameId);
    }
  }, [gameId]);

  const [activeTabId, setActiveTabId] = useState<TabId>(
    BracketBuilderEnum.PLAYERS,
  );
  const [activeGameDayData, setActiveGameDayData] =
    useState<GameDayTypeProps>();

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

  useEffect(() => {
    if (activeTabId === BracketBuilderEnum.POOLS) {
      navigation.setParams({ gestureEnabled: false });
    } else {
      navigation.setParams({ gestureEnabled: true });
    }
  }, [activeTabId]);

  useEffect(() => {
    if (currentRouteName === BRACKET_INVITE_PLAYERS) {
      return;
    }
    if (activeGameDayData?.Status === PickupGameStatusType.GameComplete) {
      return;
    }
    if (!activeGameDayData?.UUID || !activeGameDayData?.PickupGameUUID) {
      return;
    }
    const interval = setInterval(async () => {
      try {
        const res = await dispatch(
          getSingleGameDayDetails({
            gameDayId: activeGameDayData?.UUID,
            gameId: activeGameDayData?.PickupGameUUID,
          }),
        );
        if (res.meta.requestStatus === Status.FULLFILLED) {
          const response = res.payload as GameDayTypeProps;
          const newStatus = response.Status;
          const newPlayerCount = response.player_count;
          if (
            prevStatusRef.current !== newStatus ||
            prevPlayerCountRef.current !== newPlayerCount
          ) {
            prevStatusRef.current = newStatus;
            prevPlayerCountRef.current = newPlayerCount;
            getFilteredTabs(response);
            setActiveGameDayData(response);
          }
        }
      } catch (error) {
        console.error('Polling error:', error);
      }
    }, Timeout.timeout5Sec);

    return () => clearInterval(interval);
  }, [
    activeGameDayData?.UUID,
    activeGameDayData?.PickupGameUUID,
    activeGameDayData?.Status,
    currentRouteName,
  ]);

  useEffect(() => {
    if (gameDayId && gameId) {
      _handleSingleGameDayDetails(gameDayId, gameId, true);
    }
  }, [gameDayId, gameId]);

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
      !isOrganiser
    ) {
      setActiveTabId(BracketBuilderEnum.PLAYERS);
    } else if (activeGameDayData?.Status === PickupGameStatusType.GameDefault) {
      setActiveTabId(BracketBuilderEnum.PLAYERS);
    }
  }, [activeGameDayData?.Status]);

  const _handleSingleGameDayDetails = useCallback(
    (gameDayId: string, gameId: string, showLoading: boolean) => {
      setIsLoading(showLoading);
      dispatch(
        getSingleGameDayDetails({
          gameDayId: gameDayId,
          gameId: gameId,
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
    gameFormatId === CountInt.count2 || gameFormatId === CountInt.count1;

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
            isOrganizer={isOrganiser || userData?.role_permissions?.PBGO_ADMIN}
            gameDayData={activeGameDayData}
            isPrivateGame={pickupGameData?.pickup_game.set_private}
            isRepeated={
              pickupGameData?.pickup_game.repeated ===
              BracketBuilderEnum.REPEAT_NEVER
                ? false
                : true
            }
          />
        );
      case BracketBuilderEnum.POOLS:
        if (
          gameFormatId === CountInt.count2 ||
          gameFormatId === CountInt.count1
        ) {
          return (
            <BracketPools
              gameFormatId={gameFormatId}
              gameId={gameId}
              gameDayId={activeGameDayData?.UUID}
              setGameDayData={setActiveGameDayData}
              gameFormatTypeId={pickupGameData?.pickup_game?.format_id}
            />
          );
        } else {
          return (
            <BracketCourtList
              gameFormatId={gameFormatId}
              gameId={gameId}
              gameDayId={activeGameDayData?.UUID}
              setGameDayData={setActiveGameDayData}
              gameFormatTypeId={pickupGameData?.pickup_game?.format_id}
            />
          );
        }
      case BracketBuilderEnum.MATCHES:
        if (
          gameFormatId === CountInt.count2 ||
          gameFormatId === CountInt.count1
        ) {
          return (
            <MatchesList
              pickupGameInfo={pickupGameData}
              isOrganizer={
                isOrganiser || userData?.role_permissions?.PBGO_ADMIN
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
                isOrganiser || userData?.role_permissions?.PBGO_ADMIN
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
            isOrganizer={isOrganiser || userData?.role_permissions?.PBGO_ADMIN}
            gameId={gameId}
            setActiveTabId={setActiveTabId}
          />
        );
      case BracketBuilderEnum.FINAL:
        return (
          <FinalStandings
            isOrganizer={isOrganiser || userData?.role_permissions?.PBGO_ADMIN}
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
      isOrganizer: isOrganiser || userData?.role_permissions?.PBGO_ADMIN,
      gameFormatId: gameFormatId,
      routeFrom: PICKUP_CREATED_GAMES,
    });
  };

  const getFilteredTabs = (activeGameDayData?: GameDayTypeProps) => {
    if (!activeGameDayData?.Status) return;
    if (isOrganiser || userData?.role_permissions?.PBGO_ADMIN) {
      let filteredTabs = [...tabsWithRoundRobin];
      if (activeGameDayData?.Status === PickupGameStatusType.GameDefault) {
        filteredTabs = filteredTabs.filter(
          tab =>
            ![
              pickupGameTabs.matches,
              pickupGameTabs.stats,
              pickupGameTabs.final,
            ].includes(tab.id),
        );
      }
      if (
        activeGameDayData?.Status === PickupGameStatusType.OptIn ||
        activeGameDayData?.Status === PickupGameStatusType.PoolsCreated
      ) {
        filteredTabs = filteredTabs.filter(
          tab =>
            ![
              pickupGameTabs.invite,
              pickupGameTabs.stats,
              pickupGameTabs.final,
            ].includes(tab.id),
        );
      }
      if (activeGameDayData?.Status === PickupGameStatusType.MatchStarted) {
        filteredTabs = !isKotcDuprMatch
          ? filteredTabs
              .filter(
                tab =>
                  ![
                    pickupGameTabs.invite,
                    pickupGameTabs.players,
                    pickupGameTabs.pools,
                    pickupGameTabs.stats,
                  ].includes(tab.id),
              )
              .map(tab => {
                if (tab.id === pickupGameTabs.final) {
                  return {
                    ...tab,
                    label: 'Labels.brackets.leaderBoard',
                  };
                }
                return tab;
              })
          : filteredTabs.filter(
              tab =>
                ![
                  pickupGameTabs.invite,
                  pickupGameTabs.players,
                  pickupGameTabs.pools,
                  pickupGameTabs.final,
                ].includes(tab.id),
            );
      }
      if (activeGameDayData?.Status === PickupGameStatusType.GameComplete) {
        filteredTabs = !isKotcDuprMatch
          ? filteredTabs.filter(
              tab =>
                ![
                  pickupGameTabs.invite,
                  pickupGameTabs.pools,
                  pickupGameTabs.players,
                  pickupGameTabs.stats,
                ].includes(tab.id),
            )
          : filteredTabs.filter(
              tab =>
                ![
                  pickupGameTabs.invite,
                  pickupGameTabs.pools,
                  pickupGameTabs.players,
                ].includes(tab.id),
            );
      }
      setFilteredRoundRobinTabs(filteredTabs);
    } else {
      let filteredTabs = [...tabsWithRoundRobin];
      if (
        pickupGameInfo &&
        pickupGameInfo?.allow_players_to_invite_others &&
        activeGameDayData?.Status === PickupGameStatusType.GameDefault
      ) {
        filteredTabs = filteredTabs.filter(
          tab =>
            ![
              pickupGameTabs.matches,
              pickupGameTabs.stats,
              pickupGameTabs.pools,
              pickupGameTabs.final,
            ].includes(tab.id),
        );
        setFilteredRoundRobinTabs(filteredTabs);
      }
      if (
        pickupGameInfo &&
        !pickupGameInfo?.allow_players_to_invite_others &&
        activeGameDayData?.Status === PickupGameStatusType.GameDefault
      ) {
        filteredTabs = filteredTabs.filter(
          tab =>
            ![
              pickupGameTabs.matches,
              pickupGameTabs.stats,
              pickupGameTabs.pools,
              pickupGameTabs.invite,
              pickupGameTabs.final,
            ].includes(tab.id),
        );
        setFilteredRoundRobinTabs(filteredTabs);
      }
      if (
        activeGameDayData?.Status === PickupGameStatusType.OptIn ||
        activeGameDayData?.Status === PickupGameStatusType.PoolsCreated
      ) {
        filteredTabs = filteredTabs.filter(
          tab =>
            ![
              pickupGameTabs.matches,
              pickupGameTabs.stats,
              pickupGameTabs.pools,
              pickupGameTabs.invite,
              pickupGameTabs.final,
            ].includes(tab.id),
        );
        setFilteredRoundRobinTabs(filteredTabs);
      }
      if (activeGameDayData?.Status === PickupGameStatusType.MatchStarted) {
        filteredTabs = !isKotcDuprMatch
          ? filteredTabs
              .filter(
                tab =>
                  ![
                    pickupGameTabs.players,
                    pickupGameTabs.pools,
                    pickupGameTabs.invite,
                    pickupGameTabs.stats,
                  ].includes(tab.id),
              )
              .map(tab => {
                if (tab.id === pickupGameTabs.final) {
                  return {
                    ...tab,
                    label: 'Labels.brackets.leaderBoard',
                  };
                }
                return tab;
              })
          : filteredTabs.filter(
              tab =>
                ![
                  pickupGameTabs.players,
                  pickupGameTabs.pools,
                  pickupGameTabs.invite,
                  pickupGameTabs.final,
                ].includes(tab.id),
            );
        setFilteredRoundRobinTabs(filteredTabs);
      }
      if (activeGameDayData?.Status === PickupGameStatusType.GameComplete) {
        filteredTabs = !isKotcDuprMatch
          ? filteredTabs.filter(
              tab =>
                ![
                  pickupGameTabs.invite,
                  pickupGameTabs.pools,
                  pickupGameTabs.players,
                  pickupGameTabs.stats,
                ].includes(tab.id),
            )
          : filteredTabs.filter(
              tab =>
                ![
                  pickupGameTabs.invite,
                  pickupGameTabs.pools,
                  pickupGameTabs.players,
                ].includes(tab.id),
            );
        setFilteredRoundRobinTabs(filteredTabs);
      }
    }
  };

  const isGameDayCompleted =
    activeGameDayData?.Status === PickupGameStatusType.GameComplete;
  const isGameDayStarted =
    activeGameDayData?.Status === PickupGameStatusType.MatchStarted;
  const isGameOptInOrCreated =
    activeGameDayData?.Status === PickupGameStatusType.OptIn ||
    activeGameDayData?.Status === PickupGameStatusType.PoolsCreated;
  const isShowEditIcon =
    pickupGameInfo?.category_id === CountInt.count2 ||
    pickupGameInfo?.category_id === CountInt.count3;

  const renderHeaderIcon = () => {
    if (
      (isOrganiser || userData?.role_permissions?.PBGO_ADMIN) &&
      isShowEditIcon &&
      !isGameDayCompleted &&
      !isGameDayStarted &&
      !isGameOptInOrCreated
    ) {
      return <PencilCircleIcon />;
    } else {
      return <DetailsIcon />;
    }
  };

  const _handleHeaderRightIcon = useCallback(() => {
    if (pickupGameInfo?.category_id === CountInt.count1) {
      navigate(GAME_DETAILS, {
        gameDayId: activeGameDayData?.UUID,
        gameId: activeGameDayData?.PickupGameUUID,
        isOrganizer: isOrganiser || userData?.role_permissions?.PBGO_ADMIN,
        routeFrom: routeFrom,
      });
    } else {
      if (
        (isOrganiser || userData?.role_permissions?.PBGO_ADMIN) &&
        isShowEditIcon &&
        !isGameDayCompleted &&
        !isGameDayStarted &&
        !isGameOptInOrCreated
      ) {
        navigate(CREATE_AND_PLAY, {
          isEdit: true,
          gameId: gameId,
          gameFormatId: pickupGameInfo?.game_format_id,
          routeFrom: routeFrom,
        });
      } else {
        navigate(GAME_DETAILS, {
          gameDayId: activeGameDayData?.UUID,
          gameId: activeGameDayData?.PickupGameUUID,
          isOrganizer: isOrganiser || userData?.role_permissions?.PBGO_ADMIN,
          routeFrom: routeFrom,
        });
      }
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

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      {isLoading || !filterRoundRobinTabs ? (
        <ActivityIndicatorComponent
          visible={isLoading || !filterRoundRobinTabs}
        />
      ) : (
        <View style={styles.parentContainer}>
          <Header
            goBack={goBack}
            containerStyle={[
              styles.headerStyle,
              (activeTabId === BracketBuilderEnum.STATS ||
                activeTabId === BracketBuilderEnum.FINAL) &&
                styles.topHeaderContainer,
            ]}
            titleStyle={GameInfoStyles.backTitleStyle}
            title="Buttons.BACK"
            rightElement={renderHeaderIcon()}
            disabledHeaderRight={false}
            activeOpacity={Opacity.opacity8}
            onPressRightText={_handleHeaderRightIcon}
          />
          <View
            style={[
              bracketBuilderStyles.myGameContainer,
              (activeTabId === BracketBuilderEnum.STATS ||
                activeTabId === BracketBuilderEnum.FINAL) &&
                bracketBuilderStyles.leaderBoardContainer,
            ]}>
            <TabWithIconAndCalendar
              onPressInvite={() =>
                push(BRACKET_INVITE_PLAYERS, {
                  initialTab: INVITE_FRIENDS_TAB,
                  gameId: gameId,
                  gameDayId: gameDayId,
                })
              }
              containerStyle={
                (activeTabId === BracketBuilderEnum.STATS ||
                  activeTabId === BracketBuilderEnum.FINAL) &&
                bracketBuilderStyles.headerContainerStyle
              }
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
              gameFormatId={gameFormatId}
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
              isOrganiser={isOrganiser}
              playerCount={activeGameDayData?.player_count}
            />
            {renderTabContent()}
          </View>
        </View>
      )}
    </CommonSafeAreaView>
  );
};

export default PickupCreatedGames;
