import React, { useCallback, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { Labels } from '../../../constants/labels';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import { FontSizes, Fonts, Spacing } from '../../../constants/common';
import TextButtonRow from '@components/TextButtonRow';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import { LocationListItemProps } from '@screens/HomeFeed/GamesNearYou/Types/types';
import { GamesNearList, ProfileImages } from '../../../data/DummyDataList';
import { FilterImg } from '@assets/images';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import GameListPopup from '../components/GameListPopup';
import FriendListPopup from '../components/FriendsListPopup';
import ToggleButton from '@components/Button/ToggleButton';
import CustomMap from '@components/CustomMap';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import Filters from '@components/Filters';
import { GameFilterData } from './filterGameData';
import SignUpModal from '@components/SignUpModal';
import { useTranslation } from 'react-i18next';

const GameFeed = () => {
  const [listData, setListData] = useState(GamesNearList);
  const [isVisibleGamesPopup, setIsVisibleGamesPopup] = useState(false);
  const [isVisibleFriendsPopup, setIsVisibleFriendsPopup] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(GamesNearList[0]);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const [isVisibleGamesFilter, setIsVisibleGamesFilter] = useState(false);
  const sliderValue = 200
  const { courtsData, loading, error } = useFetchCourts(sliderValue);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const createGame = () => {}

  const handleClose = () => setIsVisibleGamesFilter(false);
  const { t } = useTranslation();

  useFetchLocation({ setLocation });

  const toggleView = useCallback(() => {
    setIsListView(prevState => !prevState);
  }, []);

  const getNearByContent = () => {
    switch (listData.length) {
      case 0:
        return `No ${t('Labels.exploreScreen.Game')}s ${t('Labels.exploreScreen.NearBy')}`
      case 1:
        return `1 ${t('Labels.exploreScreen.Game')} ${t('Labels.exploreScreen.NearBy')}`
      default:
        return `${listData.length} ${t('Labels.exploreScreen.Game')}s ${t('Labels.exploreScreen.NearBy')}`
    }
  }

  const locationListHeader = () => {
    return (
      <ProfileCircleHeader
        ProfileImages={ProfileImages}
        title={t('Labels.exploreScreen.People')}
        subTitle={t('Labels.exploreScreen.WantToPlay')}
        onPressHeader={()=>setIsVisibleFriendsPopup(true)}
      />
    )
  }

  const noGameNearby = () => (
    <TextButtonRow 
      note={'Labels.exploreScreen.NoGame'}
      buttonName={'Labels.exploreScreen.CreateGame'}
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
    />
  )

  const listViewContent = () => (
    <View style={styles.listView}>
      <View style={styles.hrFlex}>
        <Text
          content={getNearByContent()}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge2}
          style={ globalStyles.header2}
        />
        <TouchableOpacity onPress={() => setIsVisibleGamesFilter(true)}>
          <FilterImg />
        </TouchableOpacity>
      </View>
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
          showSignupModal={()=>setShowGuestModal(true)} 
        /> : null}
      {isVisibleFriendsPopup ? 
        <FriendListPopup 
          handleClose={()=>setIsVisibleFriendsPopup(false)} 
        /> : null}
      {isVisibleGamesFilter ? (
        <Filters filterData={GameFilterData} handleClose={handleClose} />
      ) : null}
      {showGuestModal ? <SignUpModal handleClose={() => setShowGuestModal(false)} /> : null}
    </View>
  );
};
export default GameFeed;