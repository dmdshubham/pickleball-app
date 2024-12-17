/* eslint-disable complexity */
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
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
import { isiOS } from '@constants/platform';
import {
  ADD_COURT_NAVIGATOR,
  ADD_NEW_COURT,
  EXPLORE_FEED,
  LOGIN_WELCOME,
} from '@constants/screens';
import {
  OPEN_APP_SETTINGS,
  OPEN_LOCATION_SETTINGS,
} from '@constants/settingConstants';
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
import { getCurrentPosition, getGeocodeFromLatLng } from '@utils/commonUtils';
import { navigate, replace } from '@utils/navUtils';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Linking,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import DeviceInfo from 'react-native-device-info';
import { openSettings } from 'react-native-permissions';
import { useDispatch } from 'react-redux';
import Text from '../../../components/Text';
import {
  Color,
  FontSizes,
  Fonts,
  Length,
  MapRadius,
  PointValue,
  SkillLevelRange,
  Spacing,
  Timeout,
} from '../../../constants/common';
import { filterCourtsData } from './filterCourtsData';
import { styles } from './styles';
import { CourtsProps } from './types';

const Courts = ({
  searchedLocation,
  refreshController,
  locationChange,
}: CourtsProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const isGuestLogin = isGuestUser();
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState(false);
  const [showSignUpModal, setShowSignUpModal] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [favCourtIds, setFavCourtIds] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const { favCourtData, getFavCourt, toggleFavourite } = useFavCourtLocation();
  const { courtsData, loading, refetch } = useFetchCourts(MapRadius);
  const favCourtIdsRef = useRef(favCourtIds);
  useFetchLocation({ setLocation, isRefreshing });
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const userProps = useUserTrackingProps();
  const [ratingRangeData, setRatingRangeData] = useState(
    JSON.parse(JSON.stringify(SkillLevelRange)),
  );
  const [sliderValue, setSliderValue] = useState(MapRadius);

  const hasPermission = useLocationPermission();
  const [isLoadMore, setIsLoadMore] = useState<boolean>(false);

  useEffect(() => {
    locationChange(location);
  }, [location]);

  useEffect(() => {
    if (!isGuestLogin) {
      getFavCourt();
    }
    return () => {
      !isGuestLogin ? toggleFavourite(favCourtIdsRef?.current) : null;
    };
  }, []);

  useEffect(() => {
    if (favCourtData?.data?.locations) {
      const locationIds = favCourtData.data.locations.map(
        location => location?.location_id,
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
        };
        const data = await getCourtAPI(params);
        setFilteredData(data);
      }
    };
    fetchLocationData();
  }, [searchedLocation]);

  useEffect(() => {
    favCourtIdsRef.current = favCourtIds;
  }, [favCourtIds]);

  const handleToggleFavourite = id => {
    if (isGuestLogin) {
      setShowSignUpModal(true);
    } else {
      setFavCourtIds(prevFavCourtIds => {
        if (prevFavCourtIds.includes(id)) {
          return prevFavCourtIds.filter(item => item !== id);
        } else {
          if (favCourtIds.length === Length.length5) {
            Alert.alert(API_ERROR_RESPONSE.FAV_COURT_ERROR);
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

  const handleCloseFilter = () => {
    setIsVisibleGamesNear(false);
    refetch(sliderValue);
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
                      location={location}
                      radius={MapRadius}
                      courts={filteredData}
                      showBottomSheet={true}
                      favCourtIds={favCourtIds}
                    />
                  </View>
                )}
              </ScrollView>
            ) : (
              <>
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
                      scrollEventThrottle={Timeout.Timeout700}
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
                  <View style={styles.mapView}>
                    <CustomMap
                      location={location}
                      radius={MapRadius}
                      courts={filteredData}
                      showBottomSheet={true}
                      favCourtIds={favCourtIds}
                    />
                  </View>
                )}
              </>
            )}
          </View>

          {!location?.latitude && (
            <View style={{ marginBottom: 40, justifyContent: 'center' }}>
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
            <Filters
              filterData={filterCourtsData}
              handleClose={handleCloseFilter}
              SkillLevelRangeData={ratingRangeData}
              setRatingRangeData={setRatingRangeData}
              sliderValue={sliderValue}
              setSliderValue={setSliderValue}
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
