/* eslint-disable complexity */
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { getCourtAPI } from '@apis/Services/courtsApiService';
import { FilterImg } from '@assets/images';
import NoLocationCourt from '@assets/images/noLocationCourt';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import ToggleButton from '@components/Button/ToggleButton';
import CourtsList from '@components/CourtsList';
import CustomMap from '@components/CustomMap';
import Filters from '@components/Filters';
import LocationDeniedView from '@components/LocationDeniedView';
import PaginationFooter from '@components/PaginationFooter';
import SignUpModal from '@components/SignUpModal';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import {
  ADD_COURT_NAVIGATOR,
  ADD_NEW_COURT,
  EXPLORE_FEED,
  LOGIN_WELCOME,
} from '@constants/screens';
import { SearchLocationFilter, Status } from '@enums/ENUM';
import { useFetchLocation } from '@hooks/useFetchLocation';
import useLocationPermission from '@hooks/useLocationPermission';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useIsFocused } from '@react-navigation/native';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { unAuthUser } from '@redux/reducers/authRoles';
import { getCourts, setCourts } from '@redux/reducers/courtsSlice';
import { AppDispatch } from '@redux/store';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import globalStyles from '@styles/globalStyles';
import { isGuestUser } from '@utils/authRoles';
import {
  getCurrentPosition,
  getGeocodeFromLatLng,
  handleGoToSetting,
} from '@utils/commonUtils';
import { navigate, replace } from '@utils/navUtils';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch } from 'react-redux';
import Text from '../../../components/Text';
import {
  Color,
  CountInt,
  FontSizes,
  Fonts,
  Length,
  MapRadius,
  PointValue,
  Spacing,
  Timeout,
  ToastEnumType,
  windowHeight,
} from '../../../constants/common';
import { styles } from './styles';
import { CourtsProps } from './types';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { isiOS } from '@constants/platform';
import { ShowGlobalToast } from '@utils/toastProvider';
import { Court, Location } from '@types/common';
import CourtFilters from '@components/Filters/CourtFilters';

const Courts = ({
  searchedLocation,
  refreshController,
  locationChange,
}: CourtsProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const isGuestLogin = isGuestUser();
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState<boolean>(false);
  const [showSignUpModal, setShowSignUpModal] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [favCourtIds, setFavCourtIds] = useState<number[]>([]);
  const [filteredData, setFilteredData] = useState<Court[]>([]);
  const [isListView, setIsListView] = useState<boolean>(true);
  const [location, setLocation] = useState<Location | null>(null);
  const { favCourtData, getFavCourt, toggleFavourite } = useFavCourtLocation();
  const { courtsData, loading, refetch } = useFetchCourts(MapRadius);
  const favCourtIdsRef = useRef<number[]>(favCourtIds);
  const { isLoading: isLocationFetching } = useFetchLocation({
    setLocation,
    isRefreshing,
  });
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const userProps = useUserTrackingProps();
  
  const [viewHeight, setViewHeight] = useState<number>(windowHeight);
  const { userData } = useGetUserDetails();
  const { willing_to_travel_miles = MapRadius } = userData || {};
  const [sliderValue, setSliderValue] = useState<number>(
    willing_to_travel_miles ?? MapRadius,
  );
  const hasPermission = useLocationPermission();
  const [isLoadMore, setIsLoadMore] = useState<boolean>(false);
  const [selectedAmenities, setSelectedAmenities] = useState<number[]>([]);
  const [selectedNetlines, setSelectedNetlines] = useState<number[]>([]);
  const [selectedSurfaceFeatures, setSelectedSurfaceFeatures] = useState<number[]>([]);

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
  }, [favCourtData]);

  useEffect(() => {
    if (courtsData && courtsData.length > 0) {
      setFilteredData(courtsData);
      dispatch(setCourts(courtsData));
    }
  }, [courtsData, dispatch]);

  useEffect(() => {
    const fetchLocationData = async () => {
      if (searchedLocation) {
        const addr = await getGeocodeFromLatLng(
          searchedLocation?.latitude,
          searchedLocation?.longitude,
        );
        const params = {
          county: addr?.city,
          lat: searchedLocation?.latitude,
          long: searchedLocation?.longitude,
          filter_by: SearchLocationFilter.CITY,
          page: CountInt.count1,
          amenities: selectedAmenities,
          surface_features: selectedSurfaceFeatures,
          netlines: selectedNetlines,
        };
        const data = await getCourtAPI(params);
        setFilteredData(data);
      }
    };
    fetchLocationData();
  }, [searchedLocation, selectedAmenities, selectedNetlines, selectedSurfaceFeatures]);

  useEffect(() => {
    favCourtIdsRef.current = favCourtIds;
  }, [favCourtIds]);

  const handleToggleFavourite = (id: number) => {
    if (isGuestLogin) {
      setShowSignUpModal(true);
    } else {
      setFavCourtIds(prevFavCourtIds => {
        if (prevFavCourtIds.includes(id)) {
          return prevFavCourtIds.filter(item => item !== id);
        } else {
          if (favCourtIds.length === Length.length5) {
            ShowGlobalToast(
              API_ERROR_RESPONSE.FAV_COURT_ERROR,
              ToastEnumType.error,
            );
            return prevFavCourtIds;
          }
          return [...prevFavCourtIds, id];
        }
      });
    }
  };

  const toggleView = useCallback(() => {
    setIsListView(prevState => !prevState);
  }, []);

  useEffect(() => {
    if (isFocused === false) {
      !isGuestLogin ? toggleFavourite(favCourtIdsRef?.current) : null;
    }
  }, [isFocused]);

  const addCourtPress = () => {
    if (isGuestLogin) {
      setShowSignUpModal(true);
    } else {
      navigate(ADD_COURT_NAVIGATOR, { screen: ADD_NEW_COURT });
    }
    amplitudeTrackEvent(amplitudeEvents.ADD_COURT, userProps, {
      screenName: EXPLORE_FEED,
    });
  };

  const _handleSignUp = useCallback(() => {
    setShowSignUpModal(false);
    replace(LOGIN_WELCOME);
    dispatch(unAuthUser());
  }, [dispatch]);

  const onRefresh = async () => {
    setIsRefreshing(true);
    refreshController();
    await getFavCourt();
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

  const handleCloseFilter = async () => {
    setIsVisibleGamesNear(false);
    if (searchedLocation) {
      const addr = await getGeocodeFromLatLng(
        searchedLocation?.latitude,
        searchedLocation?.longitude,
      );
      const params = {
        county: addr?.city,
        lat: searchedLocation?.latitude,
        long: searchedLocation?.longitude,
        filter_by: SearchLocationFilter.CITY,
        amenities: selectedAmenities,
        surface_features: selectedSurfaceFeatures,
        netlines: selectedNetlines,
        page: CountInt.count1,
        radius: sliderValue,
      };
      const data = await getCourtAPI(params);
      setFilteredData(data);
    } else {
      refetch(sliderValue);
    }
  };

  const _handleLoadMore = () => {
    if (!isLoadMore) {
      const pageValue =
        filteredData && filteredData?.length / Length.length10 + Length.length1;
      if (Number.isInteger(pageValue)) {
        const courtParams = {
          lat: searchedLocation?.latitude,
          long: searchedLocation?.longitude,
          page: pageValue,
          radius: sliderValue,
        };
        setIsLoadMore(true);
        dispatch(getCourts(courtParams))
          .then(res => {
            if (res?.meta?.requestStatus === Status.FULLFILLED) {
              setFilteredData(prevRes => prevRes?.concat(res?.payload));
            }
          })
          .finally(() => setIsLoadMore(false));
      } else {
        null;
      }
    }
  };
  const handleLayout = event => {
    const { height } = event?.nativeEvent?.layout;
    setViewHeight(height);
  };

  const mapLocation = searchedLocation ? searchedLocation : location;

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicatorComponent visible={loading} />
      ) : (
        <>
          {isListView ? (
            <View style={styles.hrFlex}>
              <View style={{ flexDirection: 'row' }}>
                <Text
                  content={`${filteredData?.length} ${t(
                    'Labels.exploreScreen.CourtsNearBy',
                  )}`}
                  fontFamily={Fonts.workSansMedium}
                  fontSize={FontSizes.fontLarge2}
                  style={[globalStyles.header2]}
                />
                {filteredData?.length > Length.length0 && (
                  <Text
                    content={t('Labels.exploreScreen.AddCourt')}
                    links={[
                      {
                        text: t('Labels.exploreScreen.AddCourt'),
                        onPress: addCourtPress,
                        style: { color: Color.arcticLime },
                      },
                    ]}
                    fontFamily={Fonts.workSansMedium}
                    fontSize={FontSizes.fontMedium1}
                    style={[globalStyles.header3]}
                  />
                )}
              </View>
              <TouchableOpacity
                onPress={() => {
                  setIsVisibleGamesNear(true);
                  amplitudeTrackEvent(amplitudeEvents.FILTER, userProps, {
                    screenName: EXPLORE_FEED,
                  });
                }}>
                <FilterImg />
              </TouchableOpacity>
            </View>
          ) : null}
          <View style={styles.subContainer}>
            {!loading && filteredData.length === 0 ? (
              <ScrollView
                refreshControl={
                  <RefreshControl
                    refreshing={isRefreshing}
                    onRefresh={onRefresh}
                    tintColor={Color.white}
                    colors={[Color.white]}
                  />
                }>
                {isListView ? (
                  <View style={styles.noCourtsView}>
                    <NoCourtData addCourtPress={addCourtPress} />
                  </View>
                ) : (
                  <View style={styles.mapView}>
                    <CustomMap
                      location={mapLocation}
                      radius={MapRadius}
                      courts={filteredData}
                      showBottomSheet={true}
                      favCourtIds={favCourtIds}
                    />
                  </View>
                )}
              </ScrollView>
            ) : (
              <View style={styles.fullFlex}>
                {isListView ? (
                  <View style={styles.listView}>
                    <CourtsList
                      filteredData={filteredData}
                      handleToggleFavourite={handleToggleFavourite}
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
                    />
                  </View>
                ) : (
                  <View style={styles.fullFlex} onLayout={handleLayout}>
                    <View style={{ ...styles.mapView, height: viewHeight }}>
                      <CustomMap
                        location={mapLocation}
                        radius={MapRadius}
                        courts={filteredData}
                        showBottomSheet={true}
                        isFullScreenMap
                        favCourtIds={favCourtIds}
                      />
                    </View>
                  </View>
                )}
              </View>
            )}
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
          {filteredData?.length > Length.length0 && (
            <ToggleButton
              isListView={isListView}
              toggleView={toggleView}
              bottomPosition={Spacing.large2}
            />
          )}
          {isVisibleGamesNear ? (
            <CourtFilters
              handleClose={handleCloseFilter}
              sliderValue={sliderValue}
              setSliderValue={setSliderValue}
              selectedAmenities={selectedAmenities}
              setSelectedAmenities={setSelectedAmenities}
              selectedNetlines={selectedNetlines}
              setSelectedNetlines={setSelectedNetlines}
              selectedSurfaceFeatures={selectedSurfaceFeatures}
              setSelectedSurfaceFeatures={setSelectedSurfaceFeatures}
            />
          ) : null}
          {showSignUpModal ? (
            <SignUpModal
              handleClose={() => setShowSignUpModal(false)}
              handleSignUp={_handleSignUp}
            />
          ) : null}
        </>
      )}
    </View>
  );
};

export default Courts;
