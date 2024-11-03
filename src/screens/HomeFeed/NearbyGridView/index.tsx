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

const NearbyGridView = () => {
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState(false);
  const [isVisibleTournamentsNear, setIsVisibleTournamentsNear] =
    useState(false);
  const [selectedLocation, setSelectedLocation] = useState();
  const [gamesList, setGamesList] = useState([]);
  const [isVisibleGamesPopup, setIsVisibleGamesPopup] = useState(false);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const handleClose = () => setIsVisibleGamesNear(false);
  const { tournamentData } = useGetTournaments();
  const { nearByGameData } = useExploreGame();

  const handleCloseTournaments = () => setIsVisibleTournamentsNear(false);

  const getTournamentIcon = () => (
    <View style={styles.tourImgView}>
      <Tournaments_near />
      <View style={styles.tableImgView}>
        <TableList />
      </View>
    </View>
  )
  return (
    <View>
      <View style={styles.squareOuterView}>
        <NearByGridComponent 
          count={nearByGameData?.total_game_count ?? '0'}
          title={'Labels.homeFeed.Games_near_you'}
          icon={<Games_nearby />}
          onGridPress={() => setIsVisibleGamesNear(true)}
        />
      
         <NearByGridComponent 
          count={tournamentData?.totalRecords ?? '0'}
          title={'Labels.homeFeed.Tournaments_near_you'}
          icon={getTournamentIcon()}
          onGridPress={() => setIsVisibleTournamentsNear(true)}
        />
      </View>
      <View style={styles.squareOuterView}>
      <NearByGridComponent 
          count={'0'}
          title={'Labels.homeFeed.Friends_looking'}
          icon={<Friends_looking />}
          onGridPress={() => {}}
        />
       <NearByGridComponent 
          count={'0'}
          title={'Labels.homeFeed.Game_requests'}
          icon={<Game_requests />}
          onGridPress={() => {}}
        />
      </View>
      {isVisibleGamesNear ? 
        <GamesNearYou 
          handleClose={handleClose}
          onLocationPress={(item)=>  {
            setSelectedLocation(changeApiLocationObj(item.location))
            setGamesList(item.games)
            setIsVisibleGamesPopup(true)
          }}
      /> : null}
      {isVisibleTournamentsNear ? (
        <TournamentsNearYou handleCloseTournaments={handleCloseTournaments} />
      ) : null}
       {isVisibleGamesPopup ? 
        <GameListPopup
          selectedLocation={selectedLocation}
          handleClose={()=>setIsVisibleGamesPopup(false)}
          showSignupModal={()=>setShowGuestModal(true)} 
          gameList={gamesList ?? []}
        /> : null}
      {showGuestModal ? <SignUpModal handleClose={() => setShowGuestModal(false)} /> : null}
      </View>
  );
};
export default NearbyGridView;