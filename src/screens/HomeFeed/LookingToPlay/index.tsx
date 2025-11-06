import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import ProfileStatusCard from '@components/ProfileStatusCard';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import CustomSearch from '@components/CustomSearch';
import { useFriendsPlay } from '@redux/hooks/useFriendsPlay';
import { CountInt, MapRadius, PointValue, Timeout } from '@constants/common';
import NoDataComponent from '@components/NoDataComponent';
import { changeFriendObj } from '../../../models/friendsGameModel';
import PaginationFooter from '@components/PaginationFooter';
import { push } from '@utils/navUtils';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { getCurrentPosition, handleGoToSetting } from '@utils/commonUtils';
import { USER_PROFILE_OTHER } from '@constants/screens';
import { Labels } from '@constants/labels';
import { isGuestUser } from '@utils/authRoles';
import SignUpModal from '@components/SignUpModal';
import FriendsFilter from '@components/Filters/FriendsFilter';
import { CourtViewType } from '@enums/ENUM';
import { LookingToPlayProps } from './types';
import { useFocusEffect } from '@react-navigation/native';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import useFollowUser from '@redux/hooks/useFollowUser';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import LocationDeniedView from '@components/LocationDeniedView';
import { t } from 'i18next';
import CustomMap from '@components/CustomMap';
import { useFriendsFilters } from '@redux/hooks/useFriendsFilters';
import { useFriendsLookingFilters } from '@redux/hooks/useFriendsLookingFilters';
import useLocationPermission from '@hooks/useLocationPermission';
import EmptyCourt from '@components/EmptyCourt';

// eslint-disable-next-line complexity
const LookingToPlay = ({
  isFriendsLookingToPlay = false,
}: LookingToPlayProps) => {
  const [isListView, setIsListView] = useState<boolean>(true);
  const [location, setLocation] = useState(null);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const { isLoading: isLocationFetching } = useFetchLocation({ setLocation });
  const [isVisiblePlayerFilter, setIsVisiblePlayerFilter] = useState(false);
  const {
    friendsLookingToPlayData,
    getFriendsLookingToPlay,
    pageNum,
    loading,
  } = useFriendsPlay();
  const [searchText, setSearchText] = useState<string>('');
  const [isLocationSelected, setIsLocationSelected] = useState<boolean>(false);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const { hasPermission } = useLocationPermission();
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const isGuestLogin = isGuestUser();
  const [isShowConfirmation, setIsShowConfirmation] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<boolean>(null);
  const { followUser } = useFollowUser();
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  const {
    sliderValue: friendsSliderValue,
    selectedGender: friendsSelectedGender,
    ageRange: friendsAgeRange,
    ratingRange: friendsRatingRange,
  } = useFriendsFilters();

  const {
    sliderValue: friendsLookingSliderValue,
    selectedGender: friendsLookingSelectedGender,
    ageRange: friendsLookingAgeRange,
    ratingRange: friendsLookingRatingRange,
  } = useFriendsLookingFilters();

  const sliderValue = !isFriendsLookingToPlay
    ? friendsSliderValue
    : friendsLookingSliderValue;

  const selectedGender = !isFriendsLookingToPlay
    ? friendsSelectedGender
    : friendsLookingSelectedGender;

  const ageRange = !isFriendsLookingToPlay
    ? friendsAgeRange
    : friendsLookingAgeRange;

  const ratingRange = !isFriendsLookingToPlay
    ? friendsRatingRange
    : friendsLookingRatingRange;

  const openUserDetails = item => {
    push(USER_PROFILE_OTHER, {
      userId: item?.uuid,
      routeFrom: isFriendsLookingToPlay
        ? Labels.exploreScreen.FriendsLookingToPlay
        : Labels.exploreScreen.LookingToPlay,
      locationIds: item?.location_ids,
    });
  };

  // Reset filter on screen change.
  useEffect(() => {
    if (!isLocationFetching) {
      getFilteredPlayerLookingToPlay(CountInt.count1, false);
    }
  }, [isFriendsLookingToPlay, isLocationFetching]);

  useFocusEffect(
    useCallback(() => {
      if (location?.latitude && location?.longitude) {
        getFilteredPlayerLookingToPlay();
      }
    }, [location, searchText]),
  );

  useEffect(() => {
    if (selectedLocation && selectedLocation.latitude) {
      getFilteredPlayerLookingToPlay();
    }
  }, [selectedLocation]);

  const fetchLocation = useCallback(async () => {
    try {
      const position = await getCurrentPosition();
      setLocation(position);
    } catch (error) {}
  }, []);

  useEffect(() => {
    if (hasPermission) {
      fetchLocation();
    }
  }, [hasPermission]);

  const _handleLoadMore = () => {
    if (!isLoadingMore) {
      if (pageNum < friendsLookingToPlayData?.total_pages) {
        setIsLoadingMore(true);
        getFilteredPlayerLookingToPlay(pageNum + 1);
        setTimeout(() => {
          setIsLoadingMore(false);
        }, Timeout.Timeout700);
      }
    }
  };

  const getFilterParams = () => {
    let filterParam = `&radius=${sliderValue}`;
    if (searchText && !isLocationSelected) {
      filterParam += `&search=${searchText}`;
    }
    if (selectedGender?.length) {
      filterParam += `&gender=${selectedGender[0]}`;
    }
    if (ageRange?.length) {
      filterParam += `&age_from=${ageRange[0]}&age_to=${ageRange[1]}`;
    }
    if (ratingRange?.length) {
      filterParam += `&rating_from=${ratingRange[0]}&rating_to=${ratingRange[1]}`;
    }
    if (isFriendsLookingToPlay) {
      filterParam += '&is_friend=true';
    }
    return filterParam;
  };

  const onFollow = (id: string) => {
    followUser(id);
  };

  const getFilteredPlayerLookingToPlay = (
    pageNum = CountInt.count1,
    resetFilter = false,
  ) => {
    let filterParam = getFilterParams();
    if (resetFilter) {
      filterParam = `&radius=${sliderValue}&is_friend=${isFriendsLookingToPlay}`;
    }
    getFriendsLookingToPlay({
      lat: selectedLocation
        ? selectedLocation?.latitude
        : location?.latitude || 0,
      long: selectedLocation
        ? selectedLocation?.longitude
        : location?.longitude || 0,
      page: pageNum,
      filterParam,
    });
  };

  const handleClose = () => {
    setIsVisiblePlayerFilter(false);
    setTimeout(() => {
      getFilteredPlayerLookingToPlay();
    }, Timeout.timeout300);
  };

  const checkGuestLogin = (val: boolean) => {
    if (isGuestLogin) {
      setShowGuestModal(true);
    } else {
      setIsShowConfirmation(val);
    }
  };

  const noFriends = () => {
    return (
      <EmptyCourt
        title={t('Labels.addCourt.noPlayersMode', {
          miles: sliderValue,
        })}
        noCourtsMode={true}
        onChangeFilters={() => setIsVisiblePlayerFilter(true)}
      />
    );
  };

  return (
    <>
      <CustomSearch
        handleLocationSelect={handleLocationSelect}
        toggleFilter={() => {
          setIsVisiblePlayerFilter(true);
        }}
        isFilterOpen={isVisiblePlayerFilter}
        toggleListOrMapView={setIsListView}
        isListView={isListView}
        setSearchText={setSearchText}
        setIsLocationSelected={setIsLocationSelected}
        setIsDropdownOpen={setIsDropdownOpen}
      />
      {isDropdownOpen && <View style={globalStyles.dropdownContainer} />}
      {!location?.latitude && !isLocationFetching ? (
        <View style={globalStyles.marginTop16}>
          <LocationDeniedView
            handleGoToSetting={handleGoToSetting}
            buttonLabel={t('Labels.exploreScreen.AllowAccess')}
            title={
              isFriendsLookingToPlay
                ? t('Labels.exploreScreen.NoLocationFriendNearText')
                : t('Labels.exploreScreen.NoLocationPlayerNearText')
            }
          />
        </View>
      ) : (
        <>
          <View style={[globalStyles.flex1, globalStyles.marginTop16]}>
            <ActivityIndicatorComponent
              withModal={isListView ? false : true}
              visible={loading && !isLoadingMore}
              style={
                isListView ? globalStyles.lookingToFriendLoadingStyle : null
              }
            />

            {isListView ? (
              <FlatList
                contentContainerStyle={globalStyles.paddingBottom64}
                data={
                  friendsLookingToPlayData ? friendsLookingToPlayData?.data : []
                }
                extraData={
                  friendsLookingToPlayData ? friendsLookingToPlayData?.data : []
                }
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                renderItem={({ item }) => (
                  <ProfileStatusCard
                    item={changeFriendObj(
                      item,
                      'Labels.setStatus.LookingToPlay',
                    )} // All user status will be looking to play
                    onCardPress={() => openUserDetails(item)}
                    setIsShowConfirmation={checkGuestLogin}
                    setSelectedItem={setSelectedItem}
                  />
                )}
                ListEmptyComponent={noFriends}
                ListFooterComponent={() =>
                  isLoadingMore ? (
                    <PaginationFooter />
                  ) : (
                    <View style={globalStyles.marginBottom24} />
                  )
                }
                keyExtractor={(item, index) => `${item?.uuid}-${index}`}
                onEndReached={_handleLoadMore}
                onEndReachedThreshold={CountInt.count1}
              />
            ) : (
              <CustomMap
                location={selectedLocation || location}
                radius={MapRadius}
                courts={
                  friendsLookingToPlayData ? friendsLookingToPlayData?.data : []
                }
                showBottomSheet={true}
                favCourtIds={[]}
                isFullScreenMap={true}
                type={CourtViewType.LOOKING_TO_PLAY}
                isCurrentLocationMarker={false}
                mapStyle={globalStyles.marginBottom64}
                handleLocationSelect={handleLocationSelect}
              />
            )}
          </View>
        </>
      )}

      {showGuestModal ? (
        <SignUpModal handleClose={() => setShowGuestModal(false)} />
      ) : null}
      {isVisiblePlayerFilter ? (
        <FriendsFilter
          handleClose={handleClose}
          type={!isFriendsLookingToPlay ? 'friends' : 'lookingToPlay'}
        />
      ) : null}
      <AlertModal
        isSheetVisible={isShowConfirmation}
        setSheetVisible={() => setIsShowConfirmation(false)}
        title={'Labels.exploreScreen.confirmFriendRequestSend'}
        alertFor={'Buttons.YES'}
        followUser={() => {
          setIsShowConfirmation(false);
          onFollow(selectedItem?.userId);
        }}
      />
    </>
  );
};
export default LookingToPlay;
