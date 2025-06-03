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
import useLocationPermission from '@hooks/useLocationPermission';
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
import { styles } from './styles';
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

const Courts = ({
  refreshController,
  locationChange,
  isUser,
  setSliderValueToDropdown,
}: CourtsProps) => {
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
  const { isLoading: isLocationFetching } = useFetchLocation({
    setLocation,
    isRefreshing,
  });
  const { t } = useTranslation();
  const userProps = useUserTrackingProps();
  const [viewHeight, setViewHeight] = useState<number>(windowHeight);
  const radius = SliderValues.DEFAULT;
  const [sliderValue, setSliderValue] = useState<number>(radius);
  const hasPermission = useLocationPermission();
  const [isLoadMore, setIsLoadMore] = useState<boolean>(false);
  const [selectedAmenities, setSelectedAmenities] = useState<number[]>([]);
  const [selectedNetlines, setSelectedNetlines] = useState<number[]>([]);
  const [selectedCourtType, setSelectedCourtType] = useState<number[]>([]);
  const [selectedSurfaceFeatures, setSelectedSurfaceFeatures] = useState<
    number[]
  >([]);
  const [selectedNumber, setSelectedNumber] = useState<number>();
  const [selectedCourtOrClub, setSelectedCourtOrClub] = useState<string[]>([
    'club',
    'court',
  ]);
  const [selectedAccess, setSelectedAccess] = useState<string>('');

  const [totalCourts, setTotalCourts] = useState<number>(0);
  const [hideDistance, setHideDistance] = useState<boolean>(false);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const [isLocationSelected, setIsLocationSelected] = useState<boolean>(false);
  const [isFavoriteChecked, setIsFavoriteChecked] = useState(false);
  const {
    courtsData,
    loading,
    refetch,
    checkAlreadyCreatedCourt,
    isCourtCountChecking,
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

  const hasUnlimitedAccess =
    !!userData?.role_permissions?.PBGO_UNLIMITED_ACCESS ||
    !!userData?.role_permissions?.PBGO_ADMIN;

  const { triggerPaywall, isSubscribed, isPaywallReady } = usePaywall();
  const openPaywall = async () => {
    if (!isPaywallReady) {
      return;
    }
    await triggerPaywall({
      offeringKey: PAYWALL_OFFERINGS.ADD_COURT,
      onAlreadySubscribed: () => {
        navigate(ADD_COURT_NAVIGATOR, { screen: ADD_NEW_COURT });
      },
      onClose: () => {},
    });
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
    } else {
      setFilteredData([]);
      setTotalCourts(0);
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
    } else if (hasUnlimitedAccess) {
      navigate(ADD_COURT_NAVIGATOR, { screen: ADD_NEW_COURT });
    } else {
      const courtCount = await checkAlreadyCreatedCourt();
      if (courtCount?.owned_courts_count >= CountInt.count1 && !isSubscribed) {
        setTimeout(() => {
          openPaywall();
        }, Timeout.timeout100);
      } else {
        navigate(ADD_COURT_NAVIGATOR, { screen: ADD_NEW_COURT });
      }
    }
    amplitudeTrackEvent(amplitudeEvents.ADD_COURT, userProps, {
      screenName: EXPLORE_FEED,
    });
  };

  useEffect(() => {
    if (searchText && courtsData?.Data && !isLocationSelected) {
      const filteredResults = courtsData.Data.filter(court =>
        court?.court_name?.toLowerCase().includes(searchText.toLowerCase()),
      );
      setFilteredData(filteredResults);
      setOriginalData(filteredResults);
    } else {
      setFilteredData(courtsData?.Data || []);
      setOriginalData(courtsData?.Data || []);
    }
  }, [searchText, courtsData?.Data, isLocationSelected]);

  const onRefresh = async () => {
    setIsRefreshing(true);
    refreshController();
    if (!isGuestLogin) {
      getFavCourt();
      fetchLocation();
      pullToRefreshCourt();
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

  const handleCloseFilter = async () => {
    setIsVisibleGamesNear(false);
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
      };
      const data = await getCourtAPI(params);
      setFilteredData(data?.Data || []);
      setOriginalData(data?.Data || []);
      setTotalCourts(data?.Total);
    } else {
      refetch(sliderValue);
    }
  };

  const _handleLoadMore = () => {
    if (!isLoadMore) {
      const pageValue =
        filteredData && filteredData?.length / Length.length20 + Length.length1;
      if (Number.isInteger(pageValue)) {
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
              setFilteredData(prevRes =>
                prevRes?.concat(res?.payload?.Data || []),
              );
              setOriginalData(prevRes =>
                prevRes?.concat(res?.payload?.Data || []),
              );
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

  const handleSliderValue = (value: number): void => {
    setSliderValue(value);
    setSliderValueToDropdown(value);
  };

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
      />
      <View style={styles.contentContainer}>
        <ActivityIndicatorComponent
          visible={loading || isCourtCountChecking}
          withModal={true}
        />

        {isListView && (
          <View style={styles.TextRowWrapper}>
            <View style={styles.checkItemContainer}>
              <RNCheckBox
                title=""
                callBack={handleCheckBox}
                value={isFavoriteChecked}
              />
              <Pressable onPress={handleCheckBox}>
                <Text
                  content={t('Labels.exploreScreen.ShowOnlyFavorites')}
                  style={[globalStyles.header2, styles.marginLeft8]}
                />
              </Pressable>
            </View>
            <Text
              content={t('Labels.exploreScreen.AddCourt')}
              links={[
                {
                  text: t('Labels.exploreScreen.AddCourt'),
                  onPress: addCourtPress,
                  style: {
                    color: Color.arcticLime,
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
                  onEndReachedThreshold={PointValue.point2}
                  scrollEnabled
                  scrollEventThrottle={isiOS ? Timeout.Timeout700 : 0}
                  refreshControl={
                    <RefreshControl
                      refreshing={isRefreshing}
                      onRefresh={onRefresh}
                      tintColor={Color.white}
                      colors={[Color.white]}
                    />
                  }
                  hideDistance={hideDistance}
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

        {!location?.latitude && !isLocationFetching && (
          <View style={styles.noLocationContainer}>
            <NoLocationCourt />
            <LocationDeniedView
              handleGoToSetting={() => handleGoToSetting()}
              buttonLabel={t('Labels.exploreScreen.AllowAccess')}
              title={t('Labels.exploreScreen.NoLocationCourtText')}
            />
          </View>
        )}
        {isVisibleGamesNear ? (
          <CourtFilters
            handleClose={handleCloseFilter}
            sliderValue={sliderValue}
            setSliderValue={handleSliderValue}
            selectedAmenities={selectedAmenities}
            setSelectedAmenities={setSelectedAmenities}
            selectedNetlines={selectedNetlines}
            setSelectedNetlines={setSelectedNetlines}
            selectedSurfaceFeatures={selectedSurfaceFeatures}
            selectedCourtType={selectedCourtType}
            setSelectedCourtType={setSelectedCourtType}
            setSelectedSurfaceFeatures={setSelectedSurfaceFeatures}
            selectedNumber={selectedNumber}
            setSelectedNumber={setSelectedNumber}
            selectedCourtOrClub={selectedCourtOrClub}
            setSelectedCourtOrClub={setSelectedCourtOrClub}
            selectedAccess={selectedAccess}
            setSelectedAccess={setSelectedAccess}
          />
        ) : null}
        {showSignUpModal ? (
          <SignUpModal handleClose={() => setShowSignUpModal(false)} />
        ) : null}
      </View>
    </View>
  );
};

export default Courts;
