import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import { Labels } from '../../../constants/labels';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import { FontSizes, Fonts } from '../../../constants/common';
import TextButtonRow from '@components/TextButtonRow';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import { LocationListItemProps } from '@screens/HomeFeed/GamesNearYou/Types/types';
import { GamesNearList, ProfileImages } from '../../../data/DummyDataList';
import { FavouriteSelected } from '@assets/images';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import GameListPopup from '../components/GameListPopup';
import FriendListPopup from '../components/FriendsListPopup';

const GameFeed = () => {
  const [listData, setListData] = useState(GamesNearList);
  const [isVisibleGamesPopup, setIsVisibleGamesPopup] = useState(false);
  const [isVisibleFriendsPopup, setIsVisibleFriendsPopup] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(GamesNearList[0]);
  
  const createGame = () => {}

  const getNearByContent = () => {
    switch (listData.length) {
      case 0:
        return `No ${Labels.exploreScreen.Game}s ${Labels.exploreScreen.NearBy}`
      case 1:
        return `1 ${Labels.exploreScreen.Game} ${Labels.exploreScreen.NearBy}`
      default:
        return `${listData.length} ${Labels.exploreScreen.Game}s ${Labels.exploreScreen.NearBy}`
    }
  }

  const locationListHeader = () => {
    return (
      <ProfileCircleHeader
        ProfileImages={ProfileImages}
        title={Labels.exploreScreen.People}
        subTitle={Labels.exploreScreen.WantToPlay}
        onPressHeader={()=>setIsVisibleFriendsPopup(true)}
      />
    )
  }

  const noGameNearby = () => (
    <TextButtonRow 
      note={Labels.exploreScreen.NoGame}
      buttonName={Labels.exploreScreen.CreateGame}
      onButtonPress={createGame}
    />
  )

  return (
    <View style={styles.container}>
      <Text
        content={getNearByContent()}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontLarge2}
        style={[styles.gamesNearByTitleStyle, globalStyles.header2]}
      />

      <FlatList
        data={listData}
        extraData={listData}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }: LocationListItemProps) => 
          <LocationCard 
            item={item} 
            onCardPress={()=>{
              setSelectedLocation(item)
              setIsVisibleGamesPopup(true)
            }}
            leftIcon={<FavouriteSelected />} 
          />
        }
        ListHeaderComponent={locationListHeader}
        ListEmptyComponent={noGameNearby}
        contentContainerStyle={styles.flatlistStyle}
      />
      {isVisibleGamesPopup ? 
        <GameListPopup 
          selectedLocation={selectedLocation}
          handleClose={()=>setIsVisibleGamesPopup(false)} 
        /> : null}
      {isVisibleFriendsPopup ? 
        <FriendListPopup 
          handleClose={()=>setIsVisibleFriendsPopup(false)} 
        /> : null}


    </View>
  );
};
export default GameFeed;
