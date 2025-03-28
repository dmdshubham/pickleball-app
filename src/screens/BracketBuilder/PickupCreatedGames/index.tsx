import { useCallback, useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import TabWithIconAndCalendar from '@components/BracketBuilder/UI/Game/TabWithIconAndCalendar';
import {
  tabsForGameAttendee,
  tabsWithRoundRobin,
  tabsWithKingOfCourt,
  goingMemberList,
} from '../../../data/DummyDataList';
import { bracketBuilderStyles } from '../styles';
import { PickupCreatedGamesParams, TabId } from '../types';
import { RouteProp, useFocusEffect, useRoute } from '@react-navigation/native';
import GamesCreated from '../GameCreated';
import BracketCourtList from '../KingOfCourt/BracketCourtList';
import MatchesList from '../KingOfCourt/MatchesList';
import { BracketBuilderEnum, UserStatus } from '@enums/ENUM';
import BracketPools from '../BracketPools';
import LeaderBoard from '../LeaderBoard';
import usePickupGameDayDetail from '@redux/hooks/usePickupGameDayDetail';
import GameDayModal from '../components/GameDayModal';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import moment from 'moment';
import {
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  IconSize,
} from '@constants/common';
import { CloseYellow } from '@assets/images';
import Text from '@components/Text';
import { goBack, navigate, pop } from '@utils/navUtils';
import { setActiveMatchPoolIndex } from '@redux/reducers/bracketsSlice';
import { resetGameInvitationsData } from '@redux/reducers/gameRequestSlice';
import { SCRAMBLE_BASIC_INFO } from '@constants/screens';
import { GameInfoStyles } from '../GameDetails/styles';

interface GameDayItemProps {
  uuid: string;
  start_time: string;
  user_status: string;
  status: string;
}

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

  const { getGameDayDetails, gameDayData } = usePickupGameDayDetail();
  const {
    getPickupGameData,
    pickupGameData,
    loading: gameDetailLoading,
    dispatch,
  } = useGetPickupGameDetails();

  useEffect(() => {
    if (gameId) {
      getPickupGameData(gameId);
    }
  }, [gameId]);

  const [activeTabId, setActiveTabId] = useState<TabId>(
    BracketBuilderEnum.PLAYERS,
  );
  const [showGameDayModal, setShowGameDayModal] = useState<boolean>(false);
  const [tabSelected, setTabSelected] = useState<string>('');
  const [gameDayInfo, setGameDateInfo] = useState<{
    upcomingGameDay: GameDayItemProps[];
    pastGameDay: GameDayItemProps[];
  }>({
    upcomingGameDay: [],
    pastGameDay: [],
  });
  const [activeGameDayData, setActiveGameDayData] =
    useState<GameDayItemProps>();

  const handleTabPress = (tabId: TabId) => {
    setActiveTabId(tabId);
    dispatch(setActiveMatchPoolIndex(CountInt.count0));
  };

  useEffect(() => {
    if (pickupGameData) {
      setGameDateInfo({
        upcomingGameDay: pickupGameData?.upcoming_game_days,
        pastGameDay: pickupGameData?.past_game_days,
      });
    }
  }, [pickupGameData]);

  useEffect(() => {
    if (pickupGameData && gameDayId) {
      const allGameDays = [
        ...(pickupGameData.past_game_days || []),
        ...(pickupGameData.upcoming_game_days || []),
      ];

      const result = allGameDays.find(game => game?.uuid === gameDayId) || null;
      setActiveGameDayData(activeGameDayData ? activeGameDayData : result);
    }
  }, [pickupGameData, gameDayId, gameId]);

  useFocusEffect(
    useCallback(() => {
      if (gameId && activeGameDayData?.uuid) {
        getGameDayDetails(gameId, activeGameDayData?.uuid);
      }
      return () => {};
    }, [gameId, activeGameDayData?.uuid]),
  );

  const renderTabContent = () => {
    switch (activeTabId) {
      case BracketBuilderEnum.PLAYERS:
        return (
          <GamesCreated
            playersPlayingData={goingMemberList}
            isGameAccepted={
              activeGameDayData?.user_status != UserStatus.PENDING
            }
            isInviteEnable={
              activeGameDayData?.user_status == UserStatus.ACCEPTED &&
              pickupGameData?.pickup_game?.allow_players_to_invite_others
            }
            isOrganiser={isOrganiser}
            gameDayData={gameDayData}
          />
        );
      case BracketBuilderEnum.POOLS:
        return (
          <BracketPools
            gameFormatId={gameFormatId}
            gameId={gameId}
            gameDayId={activeGameDayData?.uuid}
            currentGameDayInfo={activeGameDayData}
          />
        );
      case BracketBuilderEnum.COURTS:
        return <BracketCourtList />;
      case BracketBuilderEnum.MATCHES:
        return (
          <MatchesList
            pickupGameInfo={pickupGameData}
            isOrganizer={isOrganiser}
            gameDayId={activeGameDayData?.uuid}
            currentGameDayInfo={activeGameDayData}
            gameId={gameId}
            setActiveTabId={setActiveTabId}
          />
        );
      case BracketBuilderEnum.STATS:
        return (
          <LeaderBoard
            gameDayId={gameDayData?.UUID}
            isOrganizer={isOrganiser}
            gameDayData={gameDayData}
            getGameDayDetails={getGameDayDetails}
            gameId={gameId}
          />
        );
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
    setShowGameDayModal(true);
  };
  const onSelectGameDay = (item: GameDayItemProps) => {
    dispatch(resetGameInvitationsData());
    setActiveGameDayData(item);
    setShowGameDayModal(false);
    dispatch(setActiveMatchPoolIndex(CountInt.count0));
  };

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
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
          datetime={moment(activeGameDayData?.start_time).format(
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
                ? tabsWithRoundRobin
                : tabsWithKingOfCourt
              : tabsForGameAttendee
          }
          onTabPress={handleTabPress}
          activeTabId={activeTabId}
          disabled={
            pickupGameData?.pickup_game?.repeated ===
            BracketBuilderEnum.REPEAT_NEVER
          }
        />
        {renderTabContent()}
      </View>
      <GameDayModal
        onRequestClose={() => setShowGameDayModal(false)}
        isVisible={showGameDayModal}
        data={
          tabSelected === BracketBuilderEnum.UPCOMING
            ? gameDayInfo?.upcomingGameDay
            : gameDayInfo?.pastGameDay
        }
        onChangeTab={val => setTabSelected(val)}
        isShowTopTabs
        headerTitle="Labels.brackets.gameDay"
        onSelectGameDay={onSelectGameDay}
      />
    </CommonSafeAreaView>
  );
};

export default PickupCreatedGames;
