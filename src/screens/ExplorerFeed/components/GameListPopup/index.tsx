import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { gameListPopupProps } from './types';
import GameCard from '@components/GameCard';
import { GameCardProps } from '@components/GameCard/types';
import { SinglesNewsDummyList } from '../../../../data/DummyDataList';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';

const GameListPopup = ({ handleClose, selectedLocation, showSignupModal }: gameListPopupProps) => {
  const [listData, setListData] = useState(SinglesNewsDummyList);

  const renderGameCard = ({ item } : GameCardProps) => (
   <GameCard 
    item={item} 
    closePopup={handleClose}
    showSignupModal={showSignupModal}
  />
  )
  return (
    <ModalView>
      <View style={globalStyles.centeredView}>
        <View style={styles.modalView}>
          <LocationCard 
            item={selectedLocation} 
            onCardPress={()=>{}}
            isPopupHeader={true}
            onClosePress={handleClose}
          />
          <FlatList
            data={listData}
            extraData={listData} 
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.flatlistStyle}
            style={styles.listMainStyle}
            renderItem={renderGameCard}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default GameListPopup;
