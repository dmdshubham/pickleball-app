/* eslint-disable complexity */
import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { getCourtAPI } from '@apis/Services/courtsApiService';
import NoLocationCourt from '@assets/images/noLocationCourt';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import CourtsList from '@components/CourtsList';
import CustomMap from '@components/CustomMap';
import LocationDeniedView from '@components/LocationDeniedView';
import PaginationFooter from '@components/PaginationFooter';
import SignUpModal from '@components/SignUpModal';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import {
  ADD_COURT_NAVIGATOR,
  ADD_NEW_COURT,
  EXPLORE_FEED,
} from '@constants/screens';
import { SliderValues, Status } from '@enums/ENUM';
import { useFetchLocation } from '@hooks/useFetchLocation';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { getCourts, setCourts } from '@redux/reducers/courtsSlice';
import { AppDispatch, RootState } from '@redux/store';
import globalStyles from '@styles/globalStyles';
import { isGuestUser } from '@utils/authRoles';
import { getCurrentPosition, handleGoToSetting } from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import { useTranslation } from 'react-i18next';
import { Pressable, RefreshControl, View } from 'react-native';
import Text from '../../../components/Text';
import {
  Color,
  CountInt,
  Durations,
  FontSizes,
  Fonts,
  Length,
  PAYWALL_OFFERINGS,
  PointValue,
  Timeout,
  ToastEnumType,
  windowHeight,
} from '../../../constants/common';
import { createStyles } from './styles';
import { CourtsProps } from './types';
import { isiOS } from '@constants/platform';
import { ShowGlobalToast } from '@utils/toastProvider';
import CourtFilters from '@components/Filters/CourtFilters';
import { Court, Location } from '../../../types/common';
import CustomSearch from '@components/CustomSearch';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import RNCheckBox from '@components/Checkbox';
import { usePaywall } from '@hooks/usePaywall';
import * as screen from '@constants/screens';
import { useCourtsFilters } from '@redux/hooks/useCourtsFilters';
import useLocationPermission from '@hooks/useLocationPermission';
import { useTheme } from '@styles/theme/ThemeProvider';

const Courts = ({ refreshController, locationChange, isUser }: CourtsProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const [searchText, setSearchText] = useState<string>('');
  const isGuestLogin = isGuestUser();
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState<boolean>(false);
  const [showSignUpModal, setShowSignUpModal] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [favCourtIds, setFavCourtIds] = useState<number[]>([]);
  const [filteredData, setFilteredData] = useState<null | Court[]>(null);
  const [originalData, setOriginalData] = useState<null | Court[]>(null);
  const [isListView, setIsListView] = useState<boolean>(true);
  const [location, setLocation] = useState<Location | null>(null);
  const { favCourtData, getFavCourt, toggleFavourite } = useFavCourtLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const { isLoading: isLocationFetching } = useFetchLocation({
    setLocation,
    isRefreshing,
  });
  const {
    sliderValue,
    selectedAmenities,
    selectedNetlines,
    selectedCourtType,
    selectedSurfaceFeatures,
    selectedNumber,
    selectedCourtOrClub,
    selectedAccess,
  } = useCourtsFilters();
  const { t } = useTranslation();
  const userProps = useUserTrackingProps();
  const { hasPermission } = useLocationPermission();
  const [viewHeight, setViewHeight] = useState<number>(windowHeight);
  const radius = SliderValues.DEFAULT;
  const [isLoadMore, setIsLoadMore] = useState<boolean>(false);
  const [totalCourts, setTotalCourts] = useState<number>(0);
  const [hideDistance, setHideDistance] = useState<boolean>(false);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const [isLocationSelected, setIsLocationSelected] = useState<boolean>(false);
  const [isFavoriteChecked, setIsFavoriteChecked] = useState(false);
  const [hasReachedEnd, setHasReachedEnd] = useState(false);
  const {
    courtsData,
    loading,
    refetch,
    checkAlreadyCreatedCourt,
    isCourtCountChecking,
    setCourtsData,
  } = useFetchCourts(
    radius,
    selectedLocation?.latitude,
    selectedLocation?.longitude,
    favCourtIds,
    isUser,
  );

  const { userData } = useSelector(
    (state: RootState) => state.reducer?.getUserDetails,
  );

  const { theme } = useTheme();
  const styles = createStyles(theme);

  const hasUnlimitedAccess =
    !!userData?.role_permissions?.GAME_MAKER_UNLIMITED_ACCESS ||
    !!userData?.role_permissions?.GAME_MAKER_ADMIN;

  const { triggerPaywall, isSubscribed, isPaywallReady } = usePaywall();

  const handleNavigationToAddCourt = () => {
    navigate(ADD_COURT_NAVIGATOR, { screen: ADD_NEW_COURT });
  };

  const openPaywall = async () => {
    if (!isPaywallReady) {
      return;
    }
    const didSubscribe = await triggerPaywall({
      offeringKey: PAYWALL_OFFERINGS.ADD_COURT,
      onAlreadySubscribed: () => {
        handleNavigationToAddCourt();
      },
      onClose: () => {},
    });

    if (didSubscribe) {
      handleNavigationToAddCourt();
    }
  };

  useEffect(() => {
    if (isUser) {
      setIsFavoriteChecked(true);
    }
  }, [isUser]);

  useEffect(() => {
    if (
      selectedLocation?.latitude === location?.latitude &&
      selectedLocation?.longitude === location?.longitude
    ) {
      setHideDistance(false);
    } else {
      setHideDistance(true);
    }
  }, [selectedLocation, location]);

  useEffect(() => {
    locationChange(location);
  }, [location]);

  useEffect(() => {
    if (!isGuestLogin) {
      getFavCourt();
    }
  }, []);

  useEffect(() => {
    if (favCourtData?.data?.locations) {
      const locationIds = favCourtData.data.locations.map(
        (location: { location_id: number }) => location?.location_id,
      );
      setFavCourtIds(locationIds);
    }
  }, [favCourtData?.data?.locations]);

  useEffect(() => {
    if (courtsData?.Total && courtsData?.Data?.length > Length.length0) {
      if (isFavoriteChecked) {
        const matchedLocations = filteredData?.filter(loc =>
          favCourtIds.includes(loc.location_id),
        );
        setFilteredData(matchedLocations || []);
      } else {
        setFilteredData(originalData);
      }
      dispatch(setCourts(courtsData?.Data));
      setTotalCourts(courtsData?.Total);
      setHasReachedEnd(false); // Reset end state when new data is loaded
    } else {
      setFilteredData([]);
      setTotalCourts(0);
      setHasReachedEnd(false);
    }
  }, [
    courtsData?.Total,
    courtsData?.Data,
    dispatch,
    isFavoriteChecked,
    originalData,
  ]);

  const handleToggleFavorite = id => {
    if (isGuestLogin) {
      setShowSignUpModal(true);
    } else {
      setFavCourtIds(prevFavCourtIds => {
        if (prevFavCourtIds.includes(id)) {
          let updatedFavCourtIds = prevFavCourtIds.filter(item => item !== id);
          toggleFavourite(updatedFavCourtIds);
          return updatedFavCourtIds;
        } else {
          if (favCourtIds.length === Length.length5) {
            ShowGlobalToast(
              API_ERROR_RESPONSE.FAV_COURT_ERROR,
              ToastEnumType.error,
              Durations.High,
              ToastEnumType.modal,
            );
            return prevFavCourtIds;
          }
          let FavCourtsIds = [...prevFavCourtIds, id];
          toggleFavourite(FavCourtsIds);
          return FavCourtsIds;
        }
      });
    }
  };

  const addCourtPress = async () => {
    if (isGuestLogin) {
      setShowSignUpModal(true);
    } else if (hasUnlimitedAccess || isSubscribed) {
      handleNavigationToAddCourt();
    } else {
      const courtCount = await checkAlreadyCreatedCourt();
      if (courtCount?.owned_courts_count >= CountInt.count1) {
        setTimeout(async () => {
          await openPaywall();
        }, Timeout.timeout100);
      } else {
        handleNavigationToAddCourt();
      }
    }
    amplitudeTrackEvent(amplitudeEvents.ADD_COURT, userProps, {
      screenName: EXPLORE_FEED,
    });
  };

  useEffect(() => {
    setFilteredData(courtsData?.Data || []);
    setOriginalData(courtsData?.Data || []);
  }, [courtsData?.Data, isLocationSelected]);

  const onRefresh = async () => {
    setIsRefreshing(true);
    refreshController();
    if (!isGuestLogin) {
      await getFavCourt();
      await fetchLocation();
      await pullToRefreshCourt();
    }
    setIsRefreshing(false);
  };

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

  const pullToRefreshCourt = async () => {
    if (location) {
      handleLocationSelect(location);
    }
  };

  const handleSearch = async () => {
    setIsVisibleGamesNear(false);
    setHasReachedEnd(false);
    if (selectedLocation || location) {
      const params = {
        lat: selectedLocation?.latitude || location?.latitude,
        long: selectedLocation?.longitude || location?.longitude,
        amenities: selectedAmenities,
        access_types: selectedAccess,
        club_or_court: selectedCourtOrClub,
        court_count_ranges: selectedNumber,
        court_type_ids: selectedCourtType,
        surface_features: selectedSurfaceFeatures,
        page: CountInt.count1,
        radius: sliderValue,
        fav: favCourtIds,
        q: searchText,
      };
      const data = await getCourtAPI(params);
      setCourtsData(data);
      const filteredResults = data?.Data || [];
      setFilteredData(filteredResults);
      setOriginalData(filteredResults);
      setTotalCourts(data?.Total);
    } else {
      refetch(sliderValue);
    }
  };

  useEffect(() => {
    if (searchText) {
      handleSearch(searchText);
    }
  }, [searchText]);

  const handleCloseFilter = async () => {
    setIsVisibleGamesNear(false);
    setHasReachedEnd(false); // Reset pagination state when applying filters
    if (selectedLocation || location) {
      const params = {
        lat: selectedLocation?.latitude || location?.latitude,
        long: selectedLocation?.longitude || location?.longitude,
        amenities: selectedAmenities,
        access_types: selectedAccess,
        club_or_court: selectedCourtOrClub,
        court_count_ranges: selectedNumber,
        court_type_ids: selectedCourtType,
        surface_features: selectedSurfaceFeatures,
        page: CountInt.count1,
        radius: sliderValue,
        fav: favCourtIds,
      };
      const data = await getCourtAPI(params);
      setCourtsData(data);
      const filteredResults = data?.Data;
      setFilteredData(filteredResults);
      setOriginalData(filteredResults);
      setTotalCourts(data?.Total);
    } else {
      refetch(sliderValue);
    }
  };

  const _handleLoadMore = () => {
    if (
      !isLoadMore &&
      !hasReachedEnd &&
      filteredData &&
      filteredData.length > Length.length0
    ) {
      const pageValue = filteredData.length / Length.length20 + Length.length1;
      if (
        Number.isInteger(pageValue) &&
        filteredData.length < totalCourts &&
        totalCourts > Length.length20
      ) {
        const courtParams = {
          lat: selectedLocation?.latitude || location?.latitude,
          long: selectedLocation?.longitude || location?.longitude,
          page: pageValue,
          radius: sliderValue,
          fav: favCourtIds,
        };
        setIsLoadMore(true);
        dispatch(getCourts(courtParams))
          .then(res => {
            if (res?.meta?.requestStatus === Status.FULLFILLED) {
              const newData = res?.payload?.Data || [];
              if (
                newData.length === Length.length0 ||
                filteredData.length + newData.length >= totalCourts
              ) {
                setHasReachedEnd(true);
              }
              if (newData.length > Length.length0) {
                setFilteredData(prevRes =>
                  prevRes ? prevRes.concat(newData) : newData,
                );
                setOriginalData(prevRes =>
                  prevRes ? prevRes.concat(newData) : newData,
                );
              }
            }
          })
          .finally(() => setIsLoadMore(false));
      }
    }
  };

  const handleLayout = event => {
    const { height } = event?.nativeEvent?.layout;
    setViewHeight(height);
  };

  const mapLocation = selectedLocation ? selectedLocation : location;

  const handleCheckBox = useCallback(() => {
    setIsFavoriteChecked(prev => !prev);
  }, []);

  return (
    <View style={styles.container}>
      <CustomSearch
        handleLocationSelect={handleLocationSelect}
        toggleFilter={setIsVisibleGamesNear}
        isFilterOpen={isVisibleGamesNear}
        toggleListOrMapView={setIsListView}
        isListView={isListView}
        placeholder={'Labels.exploreScreen.SearchCourtOfClub'}
        setSearchText={setSearchText}
        setIsLocationSelected={setIsLocationSelected}
        setIsDropdownOpen={setIsDropdownOpen}
      />
      <View style={styles.contentContainer}>
        <ActivityIndicatorComponent
          visible={loading || isCourtCountChecking}
          withModal={true}
        />
        {isDropdownOpen && <View style={styles.dropdownContainer} />}
        {isListView && !isDropdownOpen && (
          <View style={styles.TextRowWrapper}>
            <View style={styles.checkItemContainer}>
              {isGuestLogin ? null : (
                <RNCheckBox
                  title=""
                  callBack={handleCheckBox}
                  value={isFavoriteChecked}
                  intialState={isFavoriteChecked}
                />
              )}
              {isGuestLogin ? null : (
                <Pressable onPress={handleCheckBox}>
                  <Text
                    content={t('Labels.exploreScreen.ShowOnlyFavorites')}
                    style={[globalStyles.header2]}
                  />
                </Pressable>
              )}
            </View>
            <Text
              content={t('Labels.exploreScreen.AddCourt')}
              links={[
                {
                  text: t('Labels.exploreScreen.AddCourt'),
                  onPress: addCourtPress,
                  style: {
                    color: theme.colors.primary,
                  },
                },
              ]}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              style={globalStyles.header3}
            />
          </View>
        )}
        <View style={styles.subContainer}>
          <View style={styles.fullFlex}>
            {isListView ? (
              <View style={styles.listView}>
                <CourtsList
                  loading={loading}
                  filteredData={filteredData}
                  handleToggleFavourite={handleToggleFavorite}
                  favCourtIds={favCourtIds}
                  onPressCall={true}
                  ListFooterComponent={() => {
                    return <>{isLoadMore ? <PaginationFooter /> : null}</>;
                  }}
                  onEndReached={_handleLoadMore}
                  onEndReachedThreshold={CountInt.count5}
                  scrollEnabled
                  scrollEventThrottle={isiOS ? Timeout.Timeout700 : 0}
                  refreshControl={
                    <RefreshControl
                      refreshing={isRefreshing}
                      onRefresh={onRefresh}
                      tintColor={Color.iris}
                      colors={[Color.iris]}
                    />
                  }
                  hideDistance={hideDistance}
                  onChangeFilters={setIsVisibleGamesNear}
                />
              </View>
            ) : (
              <View style={styles.fullFlex} onLayout={handleLayout}>
                <View style={{ ...styles.mapView, height: viewHeight }}>
                  <CustomMap
                    location={mapLocation}
                    radius={radius}
                    courts={filteredData}
                    showBottomSheet={true}
                    isFullScreenMap
                    favCourtIds={favCourtIds}
                    isCurrentLocationMarker={false}
                    setLocation={setLocation}
                    handleLocationSelect={handleLocationSelect}
                    mapStyle={globalStyles.marginBottom64}
                  />
                </View>
              </View>
            )}
          </View>
        </View>

        {!location?.latitude && !isLocationFetching && !hasPermission ? (
          <View style={styles.noLocationContainer}>
            <NoLocationCourt />
            <LocationDeniedView
              handleGoToSetting={handleGoToSetting}
              buttonLabel={t('Labels.exploreScreen.AllowAccess')}
              title={t('Labels.exploreScreen.NoLocationCourtText')}
            />
          </View>
        ) : null}
        {isVisibleGamesNear ? (
          <CourtFilters handleClose={handleCloseFilter} />
        ) : null}
        {showSignUpModal ? (
          <SignUpModal handleClose={() => setShowSignUpModal(false)} />
        ) : null}
      </View>
    </View>
  );
};

export default Courts;
