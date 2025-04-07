import { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import { get } from 'lodash';
import moment from 'moment';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import TabWithIconAndCalendar from '@components/BracketBuilder/UI/Game/TabWithIconAndCalendar';
import { RouteProp, useRoute } from '@react-navigation/native';
import {
  BracketBuilderEnum,
  DirectionEnum,
  PickupGameStatusType,
  Status,
  UserStatus,
} from '@enums/ENUM';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import {
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  IconSize,
} from '@constants/common';
import { CloseYellow } from '@assets/images';
import Text from '@components/Text';
import { goBack, navigate, pop, push } from '@utils/navUtils';
import {
  getSingleGameDayDetails,
  setActiveMatchPoolIndex,
} from '@redux/reducers/bracketsSlice';
import {
  SCRAMBLE_BASIC_INFO,
  GAME_DAY_DETAILS,
  PICKUP_CREATED_GAMES,
} from '@constants/screens';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { GameInfoStyles } from '../GameDetails/styles';
import { GetPickupGameTypes } from '../../../types/common';
import {
  tabsForGameAttendee,
  tabsWithRoundRobin,
  tabsWithKingOfCourt,
} from '../../../data/DummyDataList';
import { bracketBuilderStyles } from '../styles';
import { GameDayTypeProps, PickupCreatedGamesParams, TabId } from '../types';
import BracketPools from '../BracketPools';
import LeaderBoard from '../LeaderBoard';
import GamesCreated from '../GameCreated';
import BracketCourtList from '../KingOfCourt/BracketCourtList';
import MatchesList from '../KingOfCourt/MatchesList';
import StatsIcon from '@assets/images/statsIcon';
import FinalStandings from '../FinalStandings';

const PickupCreatedGames = () => {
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
  useState<GameDayTypeProps>();

  useEffect(() => {
    if (activeGameDayData?.Status === PickupGameStatusType.MatchStarted) {
      _handleSingleGameDayDetails(
        activeGameDayData?.UUID,
        activeGameDayData.PickupGameUUID,
        false,
      );
    }
  }, [activeGameDayData?.Status]);
  useEffect(() => {
    if (activeTabId === BracketBuilderEnum.FINAL && activeGameDayData) {
      _handleSingleGameDayDetails(
        activeGameDayData?.UUID,
        activeGameDayData.PickupGameUUID,
        false,
      );
    }
  }, [activeTabId]);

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
    } else {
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
    if (!activeGameDayData) return;
    if (!pickupGameInfo) return;
    const currentIndex = allGameDays.findIndex(
      day => day.uuid === activeGameDayData?.UUID,
    );
    if (currentIndex === -CountInt.count1) return;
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
            isOrganizer={isOrganiser}
            gameDayData={activeGameDayData}
          />
        );
      case BracketBuilderEnum.POOLS:
        return (
          <BracketPools
            gameFormatId={gameFormatId}
            gameId={gameId}
            gameDayId={activeGameDayData?.UUID}
          />
        );
      case BracketBuilderEnum.COURTS:
        return <BracketCourtList />;
      case BracketBuilderEnum.MATCHES:
        return (
          <MatchesList
            pickupGameInfo={pickupGameData}
            isOrganizer={isOrganiser}
            gameDayId={activeGameDayData?.UUID}
            gameId={gameId}
            setActiveTabId={setActiveTabId}
            setGameDayData={setActiveGameDayData}
          />
        );
      case BracketBuilderEnum.STATS:
        return (
          <LeaderBoard
            gameDayId={activeGameDayData?.UUID}
            isOrganizer={isOrganiser}
            gameId={gameId}
            setActiveTabId={setActiveTabId}
          />
        );
      case BracketBuilderEnum.FINAL:
        return <FinalStandings gameDayId={activeGameDayData?.UUID} />;
      case BracketBuilderEnum.EDIT.toLowerCase():
        navigate(SCRAMBLE_BASIC_INFO, {
          gameFormatId: gameFormatId,
          isEdit: true,
          gameId: gameId,
          routeFrom: routeFrom,
        });
        setActiveTabId(BracketBuilderEnum.PLAYERS);
        break;
      default:
        return null;
    }
  };

  const onPressDate = () => {
    push(GAME_DAY_DETAILS, {
      gameName: pickupGameData?.pickup_game.name,
      gameId: gameId,
      isOrganizer: isOrganiser,
      gameFormatId: gameFormatId,
      routeFrom: PICKUP_CREATED_GAMES,
    });
  };

  const getFilteredTabs = (activeGameDayData?: GameDayTypeProps) => {
    let filteredTabs = [...tabsWithRoundRobin];
    if (activeGameDayData?.Status === PickupGameStatusType.MatchStarted) {
      filteredTabs = filteredTabs.filter(tab => tab.id !== 'edit');
    }
    if (activeGameDayData?.Status === PickupGameStatusType.GameComplete) {
      filteredTabs = filteredTabs.filter(
        tab => !['edit', 'pools', 'players'].includes(tab.id),
      );
      // Update stats tab label
      filteredTabs = filteredTabs.map(tab =>
        tab.id === 'stats' ? { ...tab, label: 'Leaderboard' } : tab,
      );
      // Add Final tab
      filteredTabs.push({ id: 'final', label: 'Final Standings', icon: <StatsIcon /> });
    }

    return filteredTabs;
  };

  const filteredRoundRobinTabs = getFilteredTabs(activeGameDayData);

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      {isLoading ? (
        <ActivityIndicatorComponent visible={isLoading} />
      ) : (
        <View
          style={[
            bracketBuilderStyles.myGameContainer,
            activeTabId === BracketBuilderEnum.STATS &&
              bracketBuilderStyles.leaderBoardContainer,
          ]}>
          <View
            style={[
              GameInfoStyles.closeIcon,
              activeTabId === BracketBuilderEnum.STATS &&
                bracketBuilderStyles.topHeaderWidth,
            ]}>
            {/** Time being disabling this based on Jason's suggestion
             * Ref ticket: PG-2784
             */}
            {/* <TouchableOpacity
          onPress={() => {
            if (routeFrom === BracketFormatEnum.BASIC_INFO) {
              pop(CountInt.count2);
            } else {
              goBack();
            }
          }}
          style={GameInfoStyles.iconWrapper}>
          <CloseYellow
            strokeWidth={CountInt.count2}
            height={IconSize.large5}
            width={IconSize.large5}
          />
        </TouchableOpacity> 
        <View style={GameInfoStyles.headerTextStyle}>
          <Text
            numberOfLines={CountInt.count2}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
            content={pickupGameData?.pickup_game?.name ?? ''}
            style={GameInfoStyles.headerTitleText}
          />
        </View>*/}
            <View style={GameInfoStyles.iconWrapper} />
          </View>
          <TabWithIconAndCalendar
            datetime={moment(activeGameDayData?.StartTime).format(
              DateFormat.ddd_MMM_DD_h_MM_A,
            )}
            containerStyle={
              activeTabId === BracketBuilderEnum.STATS &&
              bracketBuilderStyles.headerContainerStyle
            }
            onPressDate={onPressDate}
            tabs={
              isOrganiser
                ? gameFormatId == CountInt.count2 ||
                  gameFormatId == CountInt.count1
                  ? filteredRoundRobinTabs
                  : tabsWithKingOfCourt
                : tabsForGameAttendee
            }
            onTabPress={handleTabPress}
            activeTabId={activeTabId}
            disabled={
              pickupGameData?.pickup_game?.repeated ===
              BracketBuilderEnum.REPEAT_NEVER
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
          />
          {renderTabContent()}
        </View>
      )}
    </CommonSafeAreaView>
  );
};

export default PickupCreatedGames;
