import { View, RefreshControl, Animated, Alert } from 'react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Color,
  Durations,
  Length,
  MapRadius,
  PointValue,
  Steps,
  Timeout,
  ToastEnumType,
  windowHeight,
} from '../../constants/common';
import { createStyles } from './styles';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { useDispatch, useSelector } from 'react-redux';
import { useFetchLocation } from '@hooks/useFetchLocation';
import CourtsList from '@components/CourtsList';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import ToggleButton from '@components/Button/ToggleButton';
import CustomMap from '@components/CustomMap';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { getCourts, setCourts } from '@redux/reducers/courtsSlice';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { isGuestUser } from '@utils/authRoles';
import { goBack, navigate } from '@utils/navUtils';
import {
  ADD_COURT_NAVIGATOR,
  ADD_NEW_COURT,
  APP,
  PROFILE_AVAILABILITY,
  PROFILE_FAV_COURTS,
} from '@constants/screens';
import { RootState } from '@redux/store';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import ProgressView from '@components/ProgressView';
import AnimatedView from './AnimatedView';
import { useHandleSearchCourt } from './hooks/useHandleSearchCourt';
import OnboardingFooter from '@components/Footer/Onboarding';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { ShowGlobalToast } from '@utils/toastProvider';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import PaginationFooter from '@components/PaginationFooter';
import { isiOS } from '@constants/platform';
import { LocationCordinatesTypes, Status } from '@enums/ENUM';
import { useLocation } from '@hooks/useLocation';
import { useTheme } from '@styles/theme/ThemeProvider';
import { commonStyles } from '@styles/globalStyles';

const ProfileFavCourts = ({ route }) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [favCourtIds, setFavCourtIds] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const dispatch = useDispatch();
  const isGuestLogin = isGuestUser();
  const { favCourtData, getFavCourt, toggleFavourite } = useFavCourtLocation();
  const { courtsData, loading, fetchCourts } = useFetchCourts(
    route?.params?.radius || MapRadius,
    LocationCordinatesTypes.latitude,
    LocationCordinatesTypes.longitude,
    favCourtIds,
  );
  const { userData } = useSelector(
    (state: RootState) => state.reducer?.getUserDetails,
  );
  const favCourtIdsRef = useRef(favCourtIds);
  const { updateUserDetailAPI } = useUpdateUserDetails();
  useFetchLocation({ setLocation });
  const isFocused = useIsFocused();
  const userProps = useUserTrackingProps();
  const [viewHeight, setViewHeight] = useState(windowHeight);
  const [isLoadMore, setIsLoadMore] = useState<boolean>(false);
  const { lat: currentLat, long: currentLong } = useLocation();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        await fetchCourts(route?.params?.radius ?? MapRadius);
      };
      fetchData();
    }, []),
  );

  useEffect(() => {
    getFavCourt();
  }, []);

  const handleNavigation = () => {
    const params = {
      profile_step: Steps.Step6,
    };
    updateUserDetailAPI(params);
    navigate(PROFILE_AVAILABILITY);
    amplitudeTrackEvent(amplitudeEvents.NEXT_CLICK, userProps, {
      screenName: PROFILE_FAV_COURTS,
    });
  };

  useEffect(() => {
    if (favCourtData?.data?.locations) {
      const locationIds = favCourtData.data.locations.map(
        location => location?.location_id,
      );
      setFavCourtIds(locationIds);
    }
  }, [favCourtData]);

  useEffect(() => {
    if (courtsData?.Data && courtsData?.Data?.length > 0) {
      setFilteredData(courtsData?.Data);
      dispatch(setCourts(courtsData?.Data));
    }
  }, [courtsData?.Data, dispatch]);

  useEffect(() => {
    favCourtIdsRef.current = favCourtIds;
  }, [favCourtIds]);

  const toggleView = useCallback(() => {
    setIsListView(prevState => !prevState);
  }, []);

  useEffect(() => {
    if (isFocused === false) {
      !isGuestLogin ? toggleFavourite(favCourtIdsRef?.current) : null;
    }
  }, [isFocused]);

  const onRefresh = async () => {
    setIsRefreshing(true);
    await fetchCourts(route?.params?.radius || MapRadius);
    setIsRefreshing(false);
  };

  const handleSearch = useHandleSearchCourt({
    courts: route?.params?.courts || courtsData?.Data,
    setSearchText,
    setFilteredData,
  });

  const scrollY: Animated.Value = useRef(new Animated.Value(0)).current;

  const handleToggleFavourite = id => {
    setFavCourtIds(prevFavCourtIds => {
      if (prevFavCourtIds.includes(id)) {
        return prevFavCourtIds.filter(item => item !== id);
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
        return [...prevFavCourtIds, id];
      }
    });
  };

  const addCourtPress = () => {
    navigate(APP, {
      screen: ADD_COURT_NAVIGATOR,
      params: {
        screen: ADD_NEW_COURT,
      },
    });
  };

  const handleLayout = event => {
    const { height } = event?.nativeEvent?.layout;
    setViewHeight(height);
  };

  const _handleLoadMore = () => {
    if (!isLoadMore) {
      const pageValue =
        filteredData && filteredData?.length / Length.length20 + Length.length1;
      if (Number.isInteger(pageValue)) {
        const courtParams = {
          lat: currentLat,
          long: currentLong,
          page: pageValue,
          radius: route?.params?.radius,
        };
        setIsLoadMore(true);
        dispatch(getCourts(courtParams))
          .then(res => {
            if (res?.meta?.requestStatus === Status.FULLFILLED) {
              setFilteredData(prevRes => prevRes?.concat(res?.payload?.Data));
            }
          })
          .finally(() => setIsLoadMore(false));
      } else {
        null;
      }
    }
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        {loading && !isRefreshing ? (
          <ActivityIndicatorComponent visible={loading} />
        ) : (
          <>
            <View style={styles.topViewContainer}>
              <ProgressView step={Steps.Step6} totalSteps={Steps.Step7} />
            </View>
            <AnimatedView
              scrollY={scrollY}
              searchText={searchText}
              handleSearch={handleSearch}
            />
            <View style={styles.subContainer} onLayout={handleLayout}>
              {!loading && filteredData?.length === 0 ? (
                <View>
                  {isListView ? (
                    <View style={styles.noCourtsView}>
                      <NoCourtData addCourtPress={addCourtPress} />
                    </View>
                  ) : (
                    <View style={{ ...styles.mapView, height: viewHeight }}>
                      <CustomMap
                        location={location}
                        radius={MapRadius}
                        courts={filteredData}
                        showBottomSheet={true}
                        isFullScreenMap
                        favCourtIds={favCourtIds}
                      />
                    </View>
                  )}
                </View>
              ) : (
                <View style={styles.courtListContainer}>
                  {isListView ? (
                    <View style={styles.listView}>
                      <CourtsList
                        filteredData={filteredData}
                        handleToggleFavourite={handleToggleFavourite}
                        favCourtIds={favCourtIds}
                        ListFooterComponent={() => {
                          return (
                            <>{isLoadMore ? <PaginationFooter /> : null}</>
                          );
                        }}
                        isBorderSelection={false}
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
                    <View style={{ ...styles.mapView, height: viewHeight }}>
                      <CustomMap
                        location={location}
                        radius={MapRadius}
                        courts={filteredData}
                        showBottomSheet={true}
                        isFullScreenMap
                        favCourtIds={favCourtIds}
                      />
                    </View>
                  )}
                </View>
              )}
            </View>
            {filteredData?.length > 0 ? (
              <ToggleButton isListView={isListView} toggleView={toggleView} />
            ) : null}
            <View style={styles.footerContainer}>
              <OnboardingFooter
                onBackPress={() => {
                  goBack();
                  amplitudeTrackEvent(amplitudeEvents.BACK_CLICK, userProps, {
                    screenName: PROFILE_FAV_COURTS,
                  });
                }}
                onNextPress={handleNavigation}
              />
            </View>
          </>
        )}
      </View>
    </CommonSafeAreaView>
  );
};

export default ProfileFavCourts;
