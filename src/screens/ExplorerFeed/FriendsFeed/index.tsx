import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, View, Linking } from 'react-native';
import { styles } from './styles';
import CustomMap from '@components/CustomMap';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import SignUpModal from '@components/SignUpModal';
import { openSettings } from 'react-native-permissions';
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
import NoLocationFriends from '@assets/images/noLocationFriends';
import DeviceInfo from 'react-native-device-info';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import useFriendsPlaying from '@screens/HomeFeed/NearbyTab/hooks/useFriendsPlaying';
import ProfileStatusCard from '@components/ProfileStatusCard';
import CustomSearch from '@components/CustomSearch';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import { changeFriendObj } from '../../../models/friendsGameModel';
import NoDataComponent from '@components/NoDataComponent';

const FriendsFeed = () => {
  const [listData, setListData] = useState([]);
  useState(false);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const sliderValue = 200;
  const { courtsData, loading, error } = useFetchCourts(sliderValue);
  const hasPermission = useLocationPermission();
  const isGuestLogin = isGuestUser();
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState<boolean>(false);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const { t } = useTranslation();

  const { isLoading: isLocationFetching } = useFetchLocation({ setLocation });

  const { friendsPlayingList, handleFriendsPlaying } = useFriendsPlaying();

  useEffect(() => {
    if (location?.latitude && location?.longitude) {
      handleFriendsPlaying({
        latitude: location?.latitude,
        longitude: location?.longitude,
      });
    }
  }, [location]);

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

  const noFriends = () => {
    return <NoDataComponent noDataText={'Labels.homeFeed.NoFriends'} />;
  };

  const listViewContent = () => (
    <View style={styles.listView}>
      <FlatList
        style={globalStyles.marginTop16}
        data={listData ?? []}
        renderItem={({ item }) => (
          <ProfileStatusCard
            item={changeFriendObj(item, 'Labels.setStatus.LookingToPlay')} // All user status will be looking to play
          />
        )}
        keyExtractor={({ index }) => index + ''}
        ListEmptyComponent={noFriends}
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
        courts={courtsData?.Data}
        showBottomSheet={true}
        favCourtIds={[]}
        isFullScreenMap={true}
        isCurrentLocationMarker={false}
      />
    ) : (
      <LocationDeniedView
        handleGoToSetting={handleGoToSetting}
        buttonLabel={'Labels.exploreScreen.AllowAccess'}
      />
    );
  };

  return (
    <View style={styles.container}>
      <CustomSearch
        handleLocationSelect={handleLocationSelect}
        toggleFilter={setIsVisibleGamesNear}
        isFilterOpen={isVisibleGamesNear}
        toggleListOrMapView={setIsListView}
        isListView={isListView}
        placeholder={'Labels.exploreScreen.SearchFriends'}
      />
      <View style={styles.marginTop24}>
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
        {showGuestModal ? (
          <SignUpModal handleClose={() => setShowGuestModal(false)} />
        ) : null}
      </View>
    </View>
  );
};
export default FriendsFeed;
