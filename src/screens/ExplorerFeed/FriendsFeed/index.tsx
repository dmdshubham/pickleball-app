import React, { useCallback, useEffect, useRef, useState } from 'react';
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
import useGlobalSearchUser from '@redux/hooks/useGlobalSearchUser';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

// Friends Looking to play
const FriendsFeed = () => {
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const isGuestLogin = isGuestUser();
  const { t } = useTranslation();
  const [selectedGender, setSelectedGender] = useState<string[]>([]);
  const [ageRange, setAgeRange] = useState<number[]>([]);
  const [ratingRange, setRatingRange] = useState<number[]>([]);
  const [isVisiblePlayerFilter, setIsVisiblePlayerFilter] = useState(false);
  const [sliderValue, setSliderValue] = useState(SliderValues.MIN);
  const onEndReachedCalledDuringMomentum = useRef(false);
  const [others, setOthers] = useState([]);

  const {
    searchData,
    loading,
    loadMoreUser,
    loadingMore,
    hasMoreData,
    setCurrentSearchText,
  } = useGlobalSearchUser();

  useEffect(() => {
    if (searchData?.data) {
      setOthers(searchData?.data);
    } else {
      setOthers([]);
    }
  }, [searchData]);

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

  // const getFilteredPlayerLookingToPlay = (pageNum = CountInt.count1) => {
  //   const filterParam = getFilterParams();
  //   getFriendsLookingToPlay({
  //     lat: location?.latitude,
  //     long: location?.longitude,
  //     page: pageNum,
  //     filterParam,
  //   });
  // };

  const handleLoadMore = () => {
    if (hasMoreData && !loadingMore) {
      onEndReachedCalledDuringMomentum.current = true;
      loadMoreUser();
    }
  };

  const resetMomentumFlag = () => {
    onEndReachedCalledDuringMomentum.current = false;
  };

  const listViewContent = () => (
    <View style={styles.listView}>
      <FlatList
        style={globalStyles.marginTop16}
        data={others ? others : []}
        renderItem={({ item }) => (
          <ProfileStatusCard
            item={changeFriendObj(item, 'find new friend')} // All user status will be looking to play
            onCardPress={() => openUserDetails(item)}
          />
        )}
        ListEmptyComponent={noFriends}
        onMomentumScrollBegin={resetMomentumFlag}
        ListFooterComponent={() =>
          loadingMore ? (
            <PaginationFooter />
          ) : (
            <View style={globalStyles.listBottomLargeView} />
          )
        }
        keyExtractor={({ index }) => index + ''}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={PointValue.point8}
      />
    </View>
  );

  const handleClose = () => {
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
        toggleFilter={() => {
          setIsVisiblePlayerFilter(true);
        }}
        isFilterOpen={isVisiblePlayerFilter}
        toggleListOrMapView={setIsListView}
        isListView={isListView}
        setSearchText={setCurrentSearchText}
        searchText={searchData}
        placeholder={'Labels.exploreScreen.SearchFriends'}
        fromFindNewFriend={true}
      />
      <ActivityIndicatorComponent visible={loading} />
      <View style={styles.marginTop24}>
        {isListView ? listViewContent() : mapViewContent()}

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
