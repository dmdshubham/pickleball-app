import React, { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  TouchableOpacity,
  View,
  Text as RNText,
  Linking,
} from 'react-native';
import { styles } from './styles';
import { ChatEnum, Color, Length, Spacing } from '../../../constants/common';
import TextButtonRow from '@components/TextButtonRow';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import { LocationListItemProps } from '@screens/HomeFeed/GamesNearYou/Types/types';
import { GamesNearList } from '../../../data/DummyDataList';
import { FavouriteSelected } from '@assets/images';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import GameListPopup from '../components/GameListPopup';
import FriendListPopup from '../components/FriendsListPopup';
import ToggleButton from '@components/Button/ToggleButton';
import CustomMap from '@components/CustomMap';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import PlayingFriendListPopup from '../components/PlayingFriendsPopup';
import SignUpModal from '@components/SignUpModal';
import { openSettings } from 'react-native-permissions';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import { useTranslation } from 'react-i18next';
import globalStyles from '@styles/globalStyles';
import useLocationPermission from '@hooks/useLocationPermission';
import LocationDeniedView from '@components/LocationDeniedView';
import { isiOS } from '@constants/platform';
import { getCurrentPosition } from '@utils/commonUtils';
import { isGuestUser } from '@utils/authRoles';
import {
  OPEN_APP_SETTINGS,
  OPEN_LOCATION_SETTINGS,
} from '@constants/settingConstants';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { EXPLORE_FEED, GROUP_CHANNEL } from '@constants/screens';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useFriendsPlay } from '@redux/hooks/useFriendsPlay';
import NoLocationFriends from '@assets/images/noLocationFriends';
import DeviceInfo from 'react-native-device-info';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import useFriendsPlaying from '@screens/HomeFeed/NearbyTab/hooks/useFriendsPlaying';
import { ItemsProps } from '@screens/HomeFeed/NearbyTab/Types/types';
import { SendbirdGroupChannelCreateParams } from '@sendbird/uikit-utils';
import { useSendbirdChat } from '@sendbird/uikit-react-native';
import { navigate } from '@utils/navUtils';

const FriendsFeed = () => {
  const [listData, setListData] = useState([]);
  const [isVisibleGamesPopup, setIsVisibleGamesPopup] = useState(false);
  const [isVisibleFriendsPopup, setIsVisibleFriendsPopup] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(GamesNearList[0]);
  const [isVisibleFriendsPlayingList, setIsVisibleFriendsPlayingList] =
    useState(false);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const sliderValue = 200;
  const { courtsData, loading, error } = useFetchCourts(sliderValue);
  const hasPermission = useLocationPermission();
  const isGuestLogin = isGuestUser();
  const userProps = useUserTrackingProps();
  const { friendsLookingToPlayData } = useFriendsPlay();

  const { t } = useTranslation();

  const inviteFriend = () => {
    isGuestLogin ? setShowGuestModal(true) : inviteFriendPage();
  };

  const inviteFriendPage = () => {};

  const { isLoading: isLocationFetching } = useFetchLocation({ setLocation });

  const [profileImages, setProfileImages] = useState<string[]>([]);
  const { friendsPlayingList } = useFriendsPlaying();
  const { sdk, currentUser } = useSendbirdChat();

  useEffect(() => {
    let profileImages: string[] = [];
    if (friendsPlayingList && friendsPlayingList.data.length) {
      profileImages =
        friendsPlayingList &&
        friendsPlayingList.data.map(item => item.profile_image);
    }
    setProfileImages(profileImages);
  }, [friendsPlayingList]);

  const toggleView = useCallback(() => {
    setIsListView(prevState => !prevState);
  }, []);
  const getNearByContent = () => {
    switch (listData.length) {
      case 0:
        const no = t('Labels.exploreScreen.No');
        return `${no} ${t('Labels.exploreScreen.friends')} `;
      case 1:
        return `1 ${t('Labels.exploreScreen.friend')} `;
      default:
        return `${listData.length} ${t('Labels.exploreScreen.friends')} `;
    }
  };

  const fetchLocation = useCallback(async () => {
    try {
      const position = await getCurrentPosition();
      setLocation(position);
    } catch (error) {}
  }, []);

  useEffect(() => {
    if (hasPermission && !isGuestLogin) {
      fetchLocation();
      setListData(friendsPlayingList?.data);
    }
  }, [hasPermission]);

  const locationListHeader = () => {
    let profilePics = [];
    if (friendsLookingToPlayData?.data?.length) {
      profilePics = friendsLookingToPlayData.data.map(
        friendsData => friendsData.friends[0].profile_image,
      );
    }
    if (!profilePics.length) {
      return null;
    }
    if (!isGuestLogin) {
      return (
        <ProfileCircleHeader
          profileImages={profilePics}
          title={t('Labels.exploreScreen.friends')}
          subTitle={t('Labels.exploreScreen.WantToPlay')}
          onPressHeader={() => setIsVisibleFriendsPopup(true)}
        />
      );
    }
    return null;
  };

  const noFriendAdded = () =>
    location?.latitude ? (
      <TextButtonRow
        note={'Labels.exploreScreen.NoFriendsAdded'}
        buttonName={'Buttons.INVITE_FRIENDS'}
        onButtonPress={() => {
          inviteFriend();
          amplitudeTrackEvent(amplitudeEvents.INVITE_FRIENDS, userProps, {
            screenName: EXPLORE_FEED,
          });
        }}
      />
    ) : null;

  const renderLocationCard = ({ item }: LocationListItemProps) => (
    <LocationCard
      item={item}
      onCardPress={() => {
        setSelectedLocation(item);
        setIsVisibleGamesPopup(true);
      }}
      leftIcon={<FavouriteSelected />}
    />
  );

  const listViewContent = () => (
    <View style={styles.listView}>
      <View style={styles.hrFlex}>
        <OverlappingProfileCircles images={[]} />
        <TouchableOpacity
          style={styles.marginLeft}
          onPress={() => setIsVisibleFriendsPlayingList(true)}>
          <RNText style={[globalStyles.header2, { color: Color.arcticLime }]}>
            {getNearByContent()}
            <RNText style={globalStyles.header2}>
              {t('Labels.exploreScreen.Playing')}
            </RNText>
          </RNText>
        </TouchableOpacity>
      </View>
      <FlatList
        data={GamesNearList}
        extraData={GamesNearList}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderLocationCard}
        ListHeaderComponent={locationListHeader}
        ListEmptyComponent={noFriendAdded}
        contentContainerStyle={styles.flatlistStyle}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );

  const handleGoToSetting = async () => {
    try {
      const enabled = await DeviceInfo.isLocationEnabled();
      if (isiOS) {
        if (enabled) {
          Linking.openURL(OPEN_APP_SETTINGS);
        } else {
          Linking.openURL(OPEN_LOCATION_SETTINGS);
        }
      } else {
        if (enabled) {
          openSettings();
        } else {
          Linking.openSettings().catch(() => {});
        }
      }
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GPS_ON_OFF);
    }
  };
  const mapViewContent = () => {
    return location ? (
      <CustomMap
        location={location}
        radius={sliderValue}
        courts={courtsData}
        showBottomSheet={true}
        favCourtIds={[]}
        isFullScreenMap={true}
      />
    ) : (
      <LocationDeniedView
        handleGoToSetting={handleGoToSetting}
        buttonLabel={'Labels.exploreScreen.AllowAccess'}
      />
    );
  };

  const handleRedirection = async (item: ItemsProps) => {
    setIsVisibleFriendsPlayingList(false);
    const params: SendbirdGroupChannelCreateParams = {
      invitedUserIds: [currentUser?.userId, item.uuid],
      name: ChatEnum.PrivateChat,
      isDistinct: true,
      isDiscoverable: false,
      isPublic: false,
      isStrict: true,
      operatorUserIds: [item.uuid],
      customType: ChatEnum.PrivateChat,
    };
    const channel = await sdk.groupChannel.createChannel(params);
    navigate(GROUP_CHANNEL, { channelUrl: channel.url });
  };
  const getTitle = () => {
    return profileImages?.length > Length.length1
      ? t('Labels.homeFeed.Friends')
      : t('Labels.exploreScreen.friend');
  };

  return (
    <View style={styles.container}>
      <SafeAreaView />
      {isListView ? listViewContent() : mapViewContent()}

      {!location?.latitude && !isLocationFetching && (
        <>
          <NoLocationFriends />
          <View style={styles.accessLocationContainer}>
            <LocationDeniedView
              handleGoToSetting={() => handleGoToSetting()}
              buttonLabel={t('Labels.exploreScreen.AllowAccess')}
              title={t('Labels.exploreScreen.NoLocationFriendsText')}
            />
          </View>
        </>
      )}

      {listData.length > 0 ? (
        <ToggleButton
          isListView={isListView}
          toggleView={toggleView}
          bottomPosition={Spacing.large3}
        />
      ) : null}
      {isVisibleGamesPopup ? (
        <GameListPopup
          selectedLocation={selectedLocation}
          handleClose={() => setIsVisibleGamesPopup(false)}
          showSignupModal={() => setShowGuestModal(true)}
        />
      ) : null}
      {isVisibleFriendsPopup ? (
        <FriendListPopup handleClose={() => setIsVisibleFriendsPopup(false)} />
      ) : null}
      {isVisibleFriendsPlayingList ? (
        <PlayingFriendListPopup
          handleClose={() => setIsVisibleFriendsPlayingList(false)}
          profileImages={profileImages}
          friendsPlayingList={listData}
          handleClose={() => setIsVisibleFriendsPlayingList(false)}
          headerTitle={getTitle()}
          headerSubTitle={t('Labels.homeFeed.PlayingPickleball')}
          handleRedirection={item => handleRedirection(item)}
        />
      ) : null}
      {showGuestModal ? (
        <SignUpModal handleClose={() => setShowGuestModal(false)} />
      ) : null}
    </View>
  );
};
export default FriendsFeed;
