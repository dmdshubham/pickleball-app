import { useCallback, useEffect, useState } from 'react';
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
import { BracketBuilderEnum, BracketFormatEnum } from '@enums/ENUM';
import BracketPools from '../BracketPools';
import ScrambleBasicInfo from '../Scramble/BasicInfo';
import LeaderBoard from '../LeaderBoard';
import { CountInt } from '@constants/common';
import usePickupGameDayDetail from '@redux/hooks/usePickupGameDayDetail';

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

  const [activeTabId, setActiveTabId] = useState<TabId>(
    BracketBuilderEnum.PLAYERS,
  );

  const handleTabPress = (tabId: TabId) => {
    setActiveTabId(tabId);
  };

  useFocusEffect(
    useCallback(() => {
      if (gameId && gameDayId) {
        getGameDayDetails(gameId, gameDayId);
      }
    }, [gameId, gameDayId]),
  );

  const renderTabContent = () => {
    switch (activeTabId) {
      case BracketBuilderEnum.PLAYERS:
        return (
          <GamesCreated
            playersPlayingData={goingMemberList}
            isGameAccepted={isGameAccepted}
            isOrganiser={isOrganiser}
            gameDayData={gameDayData}
          />
        );
      case BracketBuilderEnum.POOLS:
        return <BracketPools gameId={gameId} gameDayId={gameDayId} />;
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

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      <View
        style={[
          bracketBuilderStyles.myGameContainer,
          activeTabId === BracketBuilderEnum.STATS &&
            bracketBuilderStyles.leaderBoardContainer,
        ]}>
        <TabWithIconAndCalendar
          datetime="Fri Dec 22 8:00 AM" //todo this will came from api, time been not taking it from local
          containerStyle={
            activeTabId === BracketBuilderEnum.STATS &&
            bracketBuilderStyles.headerContainerStyle
          }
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
    </CommonSafeAreaView>
  );
};

export default PickupCreatedGames;
