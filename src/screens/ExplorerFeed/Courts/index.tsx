import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  TouchableOpacity,
  RefreshControl,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { FilterImg } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import {
  Color,
  FontSizes,
  Fonts,
  Length,
  LoaderSize,
  MapRadius,
  PointValue,
  SkillLevelRange,
  Spacing,
  Timeout,
} from '../../../constants/common';
import { styles } from './styles';
import Filters from '@components/Filters';
import { filterCourtsData } from './filterCourtsData';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { useDispatch } from 'react-redux';
import { useFetchLocation } from '@hooks/useFetchLocation';
import CourtsList from '@components/CourtsList';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import ToggleButton from '@components/Button/ToggleButton';
import CustomMap from '@components/CustomMap';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { getCourts, setCourts } from '@redux/reducers/courtsSlice';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { CourtsProps } from './types';
import { isGuestUser } from '@utils/authRoles';
import { navigate, replace } from '@utils/navUtils';
import {
  ADD_COURT_NAVIGATOR,
  ADD_NEW_COURT,
  APP,
  EXPLORE_FEED,
  LOGIN_WELCOME,
} from '@constants/screens';
import SignUpModal from '@components/SignUpModal';
import { unAuthUser } from '@redux/reducers/authRoles';
import { useTranslation } from 'react-i18next';
import { useIsFocused } from '@react-navigation/native';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { getCourtAPI } from '@apis/Services/courtsApiService';
import { SearchLocationFilter, Status } from '@enums/ENUM';
import { getGeocodeFromLatLng } from '@utils/commonUtils';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { AppDispatch } from '@redux/store';

const Courts = ({
  searchedLocation,
  refreshController,
  locationChange,
}: CourtsProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const isGuestLogin = isGuestUser();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const userProps = useUserTrackingProps();
  const { courtsData, loading } = useFetchCourts(MapRadius);
  const favCourtIdsRef = useRef(favCourtIds);

  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState(false);
  const [showSignUpModal, setShowSignUpModal] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [favCourtIds, setFavCourtIds] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const { favCourtData, getFavCourt, toggleFavourite } = useFavCourtLocation();
  const [ratingRangeData, setRatingRangeData] = useState(
    JSON.parse(JSON.stringify(SkillLevelRange)),
  );
  useFetchLocation({ setLocation, isRefreshing });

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

  const listFooterComponent = () => {
    return (
      <View
        style={styles.listFooterStyle}>
        {isLoadMore ? (
          <ActivityIndicator color={Color.white} size={LoaderSize.Large} />
        ) : null}
      </View>
    );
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
                      ListFooterComponent={listFooterComponent}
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
          <ToggleButton
            isListView={isListView}
            toggleView={toggleView}
            bottomPosition={Spacing.large2}
          />
          {isVisibleGamesNear ? (
            <Filters
              filterData={filterCourtsData}
              handleClose={() => setIsVisibleGamesNear(false)}
              SkillLevelRangeData={ratingRangeData}
              setRatingRangeData={setRatingRangeData}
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
