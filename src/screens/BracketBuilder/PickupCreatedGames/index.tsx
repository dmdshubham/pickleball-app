import { useCallback, useEffect, useMemo, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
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
import { bracketBuilderStyles, GameInfoStyles } from '../styles';
import { PickupCreatedGamesParams, TabId } from '../types';
import { RouteProp, useFocusEffect, useRoute } from '@react-navigation/native';
import GamesCreated from '../GameCreated';
import BracketCourtList from '../KingOfCourt/BracketCourtList';
import MatchesList from '../KingOfCourt/MatchesList';
import { BracketBuilderEnum } from '@enums/ENUM';
import BracketPools from '../BracketPools';
import ScrambleBasicInfo from '../Scramble/BasicInfo';
import LeaderBoard from '../LeaderBoard';
import usePickupGameDayDetail from '@redux/hooks/usePickupGameDayDetail';
import GameDayModal from '../components/GameDayModal';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import moment from 'moment';
import ActivityIndicator from '@components/ActivityIndicator';
import {
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  IconSize,
} from '@constants/common';
import { CloseYellow } from '@assets/images';
import Text from '@components/Text';
import { goBack } from '@utils/navUtils';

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
    gameName,
  } = route.params;

  const { getGameDayDetails, gameDayData } = usePickupGameDayDetail();
  const {
    getPickupGameData,
    pickupGameData,
    loading: gameDetailLoading,
  } = useGetPickupGameDetails();

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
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
  const [selectedGameDay, setSelectedGameDay] = useState<string>('');
  const [activeGameDayId, setActiveGameDayId] = useState<string>('');

  const handleTabPress = (tabId: TabId) => {
    setActiveTabId(tabId);
  };

  useEffect(() => {
    if (gameDayId) {
      setActiveGameDayId(gameDayId);
    }
  }, [gameDayId]);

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
    if (gameDayData) {
      setSelectedGameDay(gameDayData.StartTime);
    }
  }, [gameDayData]);

  useEffect(() => {
    if (gameId && gameDayId) {
      setActiveGameDayId(gameDayId);
      getGameDayDetails(gameId, gameDayId);
    }
  }, [gameDayId]);

  useEffect(() => {
    if (gameId && activeGameDayId && activeGameDayId !== gameDayId) {
      getGameDayDetails(gameId, activeGameDayId);
    }
  }, [activeGameDayId]);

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
        return <BracketPools gameId={gameId} gameDayId={activeGameDayId} />;
      case BracketBuilderEnum.COURTS:
        return <BracketCourtList />;
      case BracketBuilderEnum.MATCHES:
        return (
          <MatchesList
            pickupGameInfo={pickupGameData}
            isOrganizer={isOrganiser}
            gameDayId={gameDayId}
            gameDayData={gameDayData}
            gameId={gameId}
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
    setActiveGameDayId(item.uuid);
    setShowGameDayModal(false);
  };

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      <View
        style={[
          bracketBuilderStyles.myGameContainer,
          activeTabId === BracketBuilderEnum.STATS &&
            bracketBuilderStyles.leaderBoardContainer,
        ]}>
        <View style={GameInfoStyles.closeIcon}>
          <TouchableOpacity onPress={goBack} style={GameInfoStyles.iconWrapper}>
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
              content={gameName}
              style={GameInfoStyles.headerTitleText}
            />
          </View>
          <View style={GameInfoStyles.iconWrapper} />
        </View>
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
    </CommonSafeAreaView>
  );
};

export default PickupCreatedGames;
