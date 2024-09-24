import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { FavouriteSelected } from '@assets/images';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { gameListPopupProps } from './types';
import GameCard from '@components/GameCard';
import { GameCardProps } from '@components/GameCard/types';
import { SinglesNewsDummyList } from '../../../../data/DummyDataList';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';

const GameListPopup = ({ handleClose, selectedLocation }: gameListPopupProps) => {
  const [listData, setListData] = useState(SinglesNewsDummyList);

  return (
    <ModalView>
      <View style={globalStyles.centeredView}>
        <View style={styles.modalView}>
          <LocationCard 
            item={selectedLocation} 
            onCardPress={()=>{}}
            leftIcon={<FavouriteSelected />} 
            isPopupHeader={true}
            onClosePress={handleClose}
          />
          <FlatList
            data={listData}
            extraData={listData} 
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.flatlistStyle}
            style={styles.listMainStyle}
            renderItem={({ item } : GameCardProps) => <GameCard item={item} closePopup={handleClose} />} />
        </View>
      </View>
    </ModalView>
  );
};
export default GameListPopup;
