import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { gameListPopupProps } from './types';
import GameCard from '@components/GameCard';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import { changeApiGameObj } from '../../../../models/gameModel';
import TextButtonRow from '@components/TextButtonRow';

const GameListPopup = ({
  handleClose,
  selectedLocation,
  showSignupModal,
  gameList = []
}: gameListPopupProps) => {
  const [listData, setListData] = useState(gameList);

  const renderGameCard = ({ item }: any) => (
    <GameCard
      item={changeApiGameObj(item)}
      closePopup={handleClose}
      showSignupModal={showSignupModal}
    />
  );

  const createGame = () => {};

  const noGameNearby = () => (
    <TextButtonRow
      note={'Labels.exploreScreen.NoGame'}
      buttonName={'Labels.exploreScreen.CreateGame'}
      onButtonPress={createGame}
    />
  );

  return (
    <ModalView onRequestClose={handleClose}>
      <View style={globalStyles.centeredView}>
        <View style={[globalStyles.modalView, globalStyles.fullHeightModal]}>
          <LocationCard
            item={selectedLocation}
            onCardPress={() => {}}
            isPopupHeader={true}
            onClosePress={handleClose}
          />
          <FlatList
            data={listData}
            extraData={listData}
            keyExtractor={(item, index) => index.toString()}
            style={styles.listMainStyle}
            renderItem={renderGameCard}
            ListEmptyComponent={noGameNearby}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default GameListPopup;
