import React, { useState } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import {
  Games_nearby,
  Friends_looking,
  Game_requests,
  Tournaments_near,
  TableList,
} from '@assets/images';
import GamesNearYou from '../GamesNearYou';
import TournamentsNearYou from '../TournamentsNearYou';
import NearByGridComponent from './components/NearByGridComponent';
import GameListPopup from '@screens/ExplorerFeed/components/GameListPopup';
import SignUpModal from '@components/SignUpModal';
import { useGetTournaments } from '@redux/hooks/useGetTournaments';
import { useExploreGame } from '@redux/hooks/useExploreGame';
import { changeApiLocationObj } from '../../../models/recentCourtsModel';
import FriendListPopup from '@screens/ExplorerFeed/components/FriendsListPopup';
import { isGuestUser } from '@utils/authRoles';
import GameRequestPopup from '../GameRequests';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { HOME_FEED } from '@constants/screens';
import { useTranslation } from 'react-i18next';
import { useFriendsPlay } from '@redux/hooks/useFriendsPlay';
import { CountString } from '@constants/common';
import { useGameRequest } from '@redux/hooks/useGameRequest';

const NearbyGridView = () => {
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState(false);
  const [isVisibleTournamentsNear, setIsVisibleTournamentsNear] =
    useState(false);
  const [selectedLocation, setSelectedLocation] = useState();
  const [isVisibleFriendsPopup, setIsVisibleFriendsPopup] = useState(false);
  const [isVisibleRequestPopup, setIsVisibleRequestPopup] = useState(false);
  const [gamesList, setGamesList] = useState([]);
  const [isVisibleGamesPopup, setIsVisibleGamesPopup] = useState(false);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const handleClose = () => setIsVisibleGamesNear(false);
  const { tournamentData } = useGetTournaments();
  const { nearByGameData } = useExploreGame();
  const isGuestLogin = isGuestUser();
  const handleCloseTournaments = () => setIsVisibleTournamentsNear(false);
  const userProps = useUserTrackingProps();
  const { t } = useTranslation();
  const { friendsLookingToPlayData } = useFriendsPlay();
  const { gameRequestData } = useGameRequest();

  const getTournamentIcon = () => (
    <View style={styles.tourImgView}>
      <Tournaments_near />
      <View style={styles.tableImgView}>
        <TableList />
      </View>
    </View>
  );

  const onFriendsPlayingClick = () => {
    isGuestLogin ? setShowGuestModal(true) : setIsVisibleFriendsPopup(true);
  };

  const onGameRequestClick = () => {
    isGuestLogin ? setShowGuestModal(true) : setIsVisibleRequestPopup(true);
  };
  return (
    <View>
      <View style={styles.squareOuterView}>
        <NearByGridComponent
          count={nearByGameData?.total_game_count ?? CountString.count0}
          title={'Labels.homeFeed.Games_near_you'}
          icon={<Games_nearby />}
          onGridPress={() => {
            setIsVisibleGamesNear(true);
            amplitudeTrackEvent(
              `${t('Labels.homeFeed.Games_near_you')} clicked`,
              userProps,
              {
                screenName: HOME_FEED,
              },
            );
          }}
        />

        <NearByGridComponent
          count={tournamentData?.totalRecords ?? CountString.count0}
          title={'Labels.homeFeed.Tournaments_near_you'}
          icon={getTournamentIcon()}
          onGridPress={() => {
            setIsVisibleTournamentsNear(true);
            amplitudeTrackEvent(
              `${t('Labels.homeFeed.Tournaments_near_you')} clicked`,
              userProps,
              {
                screenName: HOME_FEED,
              },
            );
          }}
        />
      </View>
      <View style={styles.squareOuterView}>
        <NearByGridComponent
          count={friendsLookingToPlayData?.total_count ?? CountString.count0}
          title={'Labels.homeFeed.Friends_looking'}
          icon={<Friends_looking />}
          onGridPress={() => {
            onFriendsPlayingClick();
            amplitudeTrackEvent(
              `${t('Labels.homeFeed.Friends_looking')} clicked`,
              userProps,
              {
                screenName: HOME_FEED,
              },
            );
          }}
        />
        <NearByGridComponent
          count={gameRequestData?.total_count ?? CountString.count0}
          title={'Labels.homeFeed.Game_requests'}
          icon={<Game_requests />}
          onGridPress={() => {
            onGameRequestClick();
            amplitudeTrackEvent(
              `${t('Labels.homeFeed.Game_requests')} clicked`,
              userProps,
              {
                screenName: HOME_FEED,
              },
            );
          }}
        />
      </View>
      {isVisibleGamesNear ? (
        <GamesNearYou
          handleClose={handleClose}
          onLocationPress={item => {
            setSelectedLocation(changeApiLocationObj(item.location));
            setGamesList(item.games);
            setIsVisibleGamesPopup(true);
          }}
        />
      ) : null}
      {isVisibleTournamentsNear ? (
        <TournamentsNearYou
          handleCloseTournaments={handleCloseTournaments}
          showSignupModal={() => setShowGuestModal(true)}
        />
      ) : null}
      {isVisibleGamesPopup ? (
        <GameListPopup
          selectedLocation={selectedLocation}
          handleClose={() => setIsVisibleGamesPopup(false)}
          showSignupModal={() => setShowGuestModal(true)}
          gameList={gamesList ?? []}
        />
      ) : null}
      {isVisibleFriendsPopup ? (
        <FriendListPopup handleClose={() => setIsVisibleFriendsPopup(false)} />
      ) : null}
      {isVisibleRequestPopup ? (
        <GameRequestPopup handleClose={() => setIsVisibleRequestPopup(false)} />
      ) : null}
      {showGuestModal ? (
        <SignUpModal handleClose={() => setShowGuestModal(false)} />
      ) : null}
    </View>
  );
};
export default NearbyGridView;
