import { useCallback, useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import TabWithIconAndCalendar from '@components/BracketBuilder/UI/Game/TabWithIconAndCalendar';
import { RootState } from '@redux/store';
import { useSelector } from 'react-redux';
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
import { BracketBuilderEnum, BracketFormatEnum, UserStatus } from '@enums/ENUM';
import BracketPools from '../BracketPools';
import ScrambleBasicInfo from '../Scramble/BasicInfo';
import LeaderBoard from '../LeaderBoard';
import { CountInt, DateFormat } from '@constants/common';
import usePickupGameDayDetail from '@redux/hooks/usePickupGameDayDetail';
import GameDayModal from '../components/GameDayModal';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import moment from 'moment';
import ActivityIndicator from '@components/ActivityIndicator';

interface GameDayItemProps {
  uuid: string;
  start_time: string;
  user_status: string;
}

const PickupCreatedGames = () => {
  const route =
    useRoute<RouteProp<{ params: PickupCreatedGamesParams }, 'params'>>();
  const {
    gameId,
    isGameAccepted = false,
    isOrganiser = false,
    gameFormatId,
    gameDayId,
  } = route.params;

  const { getGameDayDetails, gameDayData, gameDayLoading } =
    usePickupGameDayDetail();
  const {
    getPickupGameData,
    pickupGameData,
    loading: gameDetailLoading,
  } = useGetPickupGameDetails();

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
  const [selectedGameDay, setSelectedGameDay] = useState<string>('');
  const [activeGameDayData, setActiveGameDayData] = useState<string>('');

  const handleTabPress = (tabId: TabId) => {
    setActiveTabId(tabId);
  };

  useEffect(() => {
    if (gameId) {
      getPickupGameData(gameId);
    }
  }, [gameId]);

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

      const result = allGameDays.find(game => game.uuid === gameDayId) || null;
      setActiveGameDayData(result);
      setSelectedGameDay(result?.start_time);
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
              activeGameDayData?.user_status == UserStatus.ACCEPTED
            }
            isOrganiser={isOrganiser}
            gameDayData={gameDayData}
          />
        );
      case BracketBuilderEnum.POOLS:
        return (
          <BracketPools gameId={gameId} gameDayId={activeGameDayData?.uuid} />
        );
      case BracketBuilderEnum.COURTS:
        return <BracketCourtList />;
      case BracketBuilderEnum.MATCHES:
        return <MatchesList />;
      case BracketBuilderEnum.STATS:
        return <LeaderBoard />;
      case BracketBuilderEnum.EDIT.toLowerCase():
        return (
          <ScrambleBasicInfo
            gameFormatId={gameFormatId}
            isEdit={true}
            gameId={gameId}
          />
        );
      default:
        return null;
    }
  };

  const onPressDate = () => {
    setShowGameDayModal(true);
  };
  const onSelectGameDay = item => {
    setActiveGameDayData(item);
    setSelectedGameDay(item?.start_time);
    setShowGameDayModal(false);
  };

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      {gameDetailLoading ? (
        <ActivityIndicator visible={gameDetailLoading} withModal={false} />
      ) : (
        <>
          <View
            style={[
              bracketBuilderStyles.myGameContainer,
              activeTabId === BracketBuilderEnum.STATS &&
                bracketBuilderStyles.leaderBoardContainer,
            ]}>
            <TabWithIconAndCalendar
              datetime={moment(selectedGameDay).format(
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
        </>
      )}
    </CommonSafeAreaView>
  );
};

export default PickupCreatedGames;
