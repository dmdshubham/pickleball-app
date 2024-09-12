import React, { useCallback, useState } from 'react';
import { FlatList, View } from 'react-native';
import { Labels } from '../../../constants/labels';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import { FontSizes, Fonts, Spacing } from '../../../constants/common';
import TextButtonRow from '@components/TextButtonRow';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import { LocationListItemProps } from '@screens/HomeFeed/GamesNearYou/Types/types';
import { GamesNearList, ProfileImages } from '../../../data/DummyDataList';
import { FavouriteSelected } from '@assets/images';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import GameListPopup from '../components/GameListPopup';
import FriendListPopup from '../components/FriendsListPopup';
import ToggleButton from '@components/Button/ToggleButton';
import CustomMap from '@components/CustomMap';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';

const GameFeed = () => {
  const [listData, setListData] = useState(GamesNearList);
  const [isVisibleGamesPopup, setIsVisibleGamesPopup] = useState(false);
  const [isVisibleFriendsPopup, setIsVisibleFriendsPopup] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(GamesNearList[0]);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const sliderValue = 200
  const { courtsData, loading, error } = useFetchCourts(sliderValue);
  
  const createGame = () => {}

  useFetchLocation({ setLocation });

  const toggleView = useCallback(() => {
    setIsListView(prevState => !prevState);
  }, []);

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

  const renderLocationCard = ({ item }: LocationListItemProps) => (
    <LocationCard 
      item={item} 
      onCardPress={()=>{
        setSelectedLocation(item)
        setIsVisibleGamesPopup(true)
      }}
      leftIcon={<FavouriteSelected />} 
    />
  )

  const listViewContent = () => (
    <View style={styles.listView}>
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
        renderItem={renderLocationCard}
        ListHeaderComponent={locationListHeader}
        ListEmptyComponent={noGameNearby}
        contentContainerStyle={styles.flatlistStyle}
      />
    </View>
  )

  const mapViewContent = () => {
    return(
      <CustomMap
        location={location}
        radius={sliderValue}
        courts={courtsData}
        showBottomSheet={true}
        favCourtIds={[]}
        isFullScreenMap={true}
      />
    )
  }

  return (
    <View style={styles.container}>
      {isListView ? listViewContent() : mapViewContent()}
      {listData.length > 0 ? (
        <ToggleButton 
          isListView={isListView} 
          toggleView={toggleView} 
          bottomPosition={Spacing.large3}
        />
      ) : null}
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
