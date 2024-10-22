import React, { useCallback, useState } from 'react';
import { FlatList, SafeAreaView, TouchableOpacity, View , Text as RNText} from 'react-native';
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
import Filters from '@components/Filters';
import { FriendsFilterData, FriendsPlayingList } from './filterFriendsData';
import PlayingFriendListPopup from '../components/PlayingFriendsPopup';
import SignUpModal from '@components/SignUpModal';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import { useTranslation } from 'react-i18next';

const FriendsFeed = () => {
  const [listData, setListData] = useState(GamesNearList);
  const [isVisibleGamesPopup, setIsVisibleGamesPopup] = useState(false);
  const [isVisibleFriendsPopup, setIsVisibleFriendsPopup] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(GamesNearList[0]);
  const [isVisibleFriendsPlayingList, setIsVisibleFriendsPlayingList] = useState(false);
  const [showGuestModal,setShowGuestModal] = useState(false)
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const [isVisibleGamesFilter, setIsVisibleGamesFilter] = useState(false);
  const sliderValue = 200
  const { courtsData, loading, error } = useFetchCourts(sliderValue);
  
  const { t } = useTranslation()
  const createGame = () => {}

  const handleClose = () => setIsVisibleGamesFilter(false);

  useFetchLocation({ setLocation });

  const toggleView = useCallback(() => {
    setIsListView(prevState => !prevState);
  }, []);
  const getNearByContent = () => {
    switch (listData.length) {
      case 0:
        const no = t('Labels.exploreScreen.No');
        const friendsPlaying = t('Labels.exploreScreen.FriendsPlaying');
        return `${no} ${friendsPlaying}`;
              case 1:
        return `1 ${t('Labels.exploreScreen.FriendsPlaying')}`
      default:
        return `${listData.length} ${t('Labels.exploreScreen.FriendsPlaying')}`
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
      leftIcon={<FavouriteSelected />} 
    />
  )

  const listViewContent = () => (
    <View style={styles.listView}>
      <View style={styles.hrFlex}>
        <OverlappingProfileCircles images={ProfileImages} />
        <TouchableOpacity style={styles.marginLeft} onPress={() => setIsVisibleFriendsPlayingList(true)}>
        {/* <Text
          content={getNearByContent()}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge2}
          style={globalStyles.header2}
        /> */}
        <RNText          
          style={[globalStyles.header2, styles.rnTextStyle]}
        >
          {getNearByContent()}
        </RNText>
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
      <SafeAreaView/>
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
        <Filters filterData={FriendsFilterData} handleClose={handleClose} />
      ) : null}
      {isVisibleFriendsPlayingList ? (
        <PlayingFriendListPopup 
          handleClose={()=>setIsVisibleFriendsPlayingList(false)} 
        />
      ) : null}
      {showGuestModal ? <SignUpModal handleClose={() => setShowGuestModal(false)} /> : null}

    </View>
  );
};
export default FriendsFeed;