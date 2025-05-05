import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, View, Linking } from 'react-native';
import { styles } from './styles';
import CustomMap from '@components/CustomMap';
import { useFetchLocation } from '@hooks/useFetchLocation';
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
import PaginationFooter from '@components/PaginationFooter';
import { USER_PROFILE_OTHER } from '@constants/screens';
import { push } from '@utils/navUtils';
import { Labels } from '@constants/labels';
import { useFriendsPlay } from '@redux/hooks/useFriendsPlay';
import { CountInt, PointValue, Timeout } from '@constants/common';
import FriendsFilter from '@components/Filters/FriendsFilter';
import { SliderValues } from '@enums/ENUM';

// Friends Looking to play
const FriendsFeed = () => {
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const hasPermission = useLocationPermission();
  const isGuestLogin = isGuestUser();
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState<boolean>(false);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const { t } = useTranslation();
  const { friendsLookingToPlayData, getFriendsLookingToPlay, pageNum } =
    useFriendsPlay();
  const { isLoading: isLocationFetching } = useFetchLocation({ setLocation });
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [selectedGender, setSelectedGender] = useState<string[]>([]);
  const [ageRange, setAgeRange] = useState<number[]>([]);
  const [ratingRange, setRatingRange] = useState<number[]>([]);
  const { friendsPlayingList, handleFriendsPlaying } = useFriendsPlaying();
  const [isVisiblePlayerFilter, setIsVisiblePlayerFilter] = useState(false);
  const [sliderValue, setSliderValue] = useState(SliderValues.MIN);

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
    }
  }, [hasPermission]);

  const noFriends = () => {
    return <NoDataComponent noDataText={'Labels.homeFeed.NoFriends'} />;
  };

  const openUserDetails = item => {
    if (isGuestLogin) {
      setShowGuestModal(true);
    } else {
      push(USER_PROFILE_OTHER, {
        userId: item?.uuid,
        routeFrom: Labels.exploreScreen.LookingToPlay,
      });
    }
  };

  const getFilterParams = () => {
    let filterParam = '';
    if (selectedGender?.length) {
      filterParam += `&gender=${selectedGender[0]}`;
    }
    if (ageRange?.length) {
      filterParam += `&age_from=${ageRange[0]}&age_to=${ageRange[1]}`;
    }
    if (ratingRange?.length) {
      filterParam += `&rating_from=${ratingRange[0]}&rating_to=${ratingRange[1]}`;
    }
    return filterParam;
  };

  const getFilteredPlayerLookingToPlay = (pageNum = CountInt.count1) => {
    const filterParam = getFilterParams();
    getFriendsLookingToPlay({
      lat: location?.latitude,
      long: location?.longitude,
      page: pageNum,
      filterParam,
    });
  };

  const _handleLoadMore = () => {
    if (!isLoadingMore) {
      if (pageNum < friendsLookingToPlayData?.total_pages) {
        setIsLoadingMore(true);
        getFriendsLookingToPlay({
          lat: location?.latitude,
          long: location?.longitude,
          page: pageNum + 1,
        });
        setTimeout(() => {
          setIsLoadingMore(false);
        }, Timeout.Timeout700);
      }
    }
  };

  const listViewContent = () => (
    <View style={styles.listView}>
      <FlatList
        style={globalStyles.marginTop16}
        data={friendsLookingToPlayData ? friendsLookingToPlayData?.data : []}
        renderItem={({ item }) => (
          <ProfileStatusCard
            item={changeFriendObj(item, 'Labels.setStatus.LookingToPlay')} // All user status will be looking to play
            onCardPress={() => openUserDetails(item)}
          />
        )}
        ListEmptyComponent={noFriends}
        ListFooterComponent={() =>
          isLoadingMore ? (
            <PaginationFooter />
          ) : (
            <View style={globalStyles.listBottomLargeView} />
          )
        }
        keyExtractor={({ index }) => index + ''}
        onEndReached={_handleLoadMore}
        onEndReachedThreshold={PointValue.point8}
      />
    </View>
  );

  const handleClose = () => {
    getFilteredPlayerLookingToPlay();
    setIsVisiblePlayerFilter(false);
  };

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
        courts={[]}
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
        toggleFilter={() => {
          setIsVisiblePlayerFilter(true);
        }}
        isFilterOpen={isVisiblePlayerFilter}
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
        {isVisiblePlayerFilter ? (
          <FriendsFilter
            sliderValue={sliderValue}
            setSliderValue={setSliderValue}
            handleClose={handleClose}
            selectedGender={selectedGender}
            setSelectedGender={setSelectedGender}
            selectedAgeRange={ageRange}
            setAgeRange={setAgeRange}
            selectedRatingRange={ratingRange}
            setRatingRange={setRatingRange}
          />
        ) : null}
      </View>
    </View>
  );
};
export default FriendsFeed;
