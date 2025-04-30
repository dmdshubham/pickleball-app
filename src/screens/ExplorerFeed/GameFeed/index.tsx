import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Linking, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import {
  Color,
  CountInt,
  DateFormat,
  MapRadius,
  SkillLevelRange,
  Timeout,
} from '../../../constants/common';
import TextButtonRow from '@components/TextButtonRow';
import { ArrowRight } from '@assets/images';
import GameListPopup from '../components/GameListPopup';
import CustomMap from '@components/CustomMap';
import { useFetchLocation } from '@hooks/useFetchLocation';
import Filters from '@components/Filters';
import { GameFilterData } from './filterGameData';
import SignUpModal from '@components/SignUpModal';
import { useTranslation } from 'react-i18next';
import { useExploreGame } from '@redux/hooks/useExploreGame';
import { changeApiLocationObj } from '../../../models/recentCourtsModel';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { navigate } from '@utils/navUtils';
import { isGuestUser } from '@utils/authRoles';
import { BRACKET_PICKUP_PICKLEBALL, EXPLORE_FEED, GAME_DETAILS } from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import LocationDeniedView from '@components/LocationDeniedView';
import DeviceInfo from 'react-native-device-info';
import { isiOS } from '@constants/platform';
import {
  OPEN_APP_SETTINGS,
  OPEN_LOCATION_SETTINGS,
} from '@constants/settingConstants';
import { openSettings } from 'react-native-permissions';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { Affirmatives, SliderValues } from '@enums/ENUM';
import CustomSearch from '@components/CustomSearch';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import LeftArrow from '@assets/images/leftArrow';
import CircleBackButton from '@components/CircleBackButton';
import CalendarDateComponent from '@components/CalendarDate';
import moment from 'moment-timezone';
import { useNearByGame } from '@hooks/useNearByGame';
import { useFocusEffect } from '@react-navigation/native';
import PublicGameCard from './PublicGameCard';
import CalendarDateSelectModal from '@components/CalendarModal';
import { DateData } from 'react-native-calendars';
import PaginationFooter from '@components/PaginationFooter';
import { Labels } from '@constants/labels';
import useLocationPermission from '@hooks/useLocationPermission';
import { getCurrentPosition } from '@utils/commonUtils';
import { requestPermission } from '@utils/authUtils';

const GameFeed = () => {
  const [isVisibleGamesPopup, setIsVisibleGamesPopup] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState();
  const [gamesForLoc, setGamesForLoc] = useState([]);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const [isVisibleGamesFilter, setIsVisibleGamesFilter] = useState(false);
  const [courtsData, setCourtData] = useState([]);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<DateData>();
  const [dateAndTime, setDateAndTime] = useState<string>('Labels.brackets.now');
  const [pageCount, setPageCount] = useState<Number>(CountInt.count1);
  const [requestLoadMore, setRequestLoadMore] = useState<boolean>(false);
  const [askLocationPermission, setAskLocationPermission] = useState(false);
  const [showPermissionGranted, setShowPermissionGranted] = useState(false);
  const [isLocationAccessPopupOpened, setIsLocationAccessPopupOpened] =
    useState(false);

  const { getGameCourtList, nearByGameData } = useExploreGame();
  const isGuestLogin = isGuestUser();
  const [ratingRangeData, setRatingRangeData] = useState(
    JSON.parse(JSON.stringify(SkillLevelRange)),
  );
  const [skillLevel, setSkillLevel] = useState<{ min?: string; max?: string }>({
    min: '',
    max: '',
  });

  const [count, setCount] = useState(0);
  const [date, setDate] = useState(moment().format(DateFormat.ddd_MMM_DD));
  const [dateForm, setDateForm] = useState(
    moment().utc().format(DateFormat.YYYY_MM_DDTHH_mm_ss_z),
  );

  const {
    data,
    getNearByGame,
    loading,
    clearData,
    isLoadingMore,
    page,
    hasMore,
  } = useNearByGame();

  const hasPermission = useLocationPermission();

  const fetchLocation = useCallback(async () => {
    try {
      const position = await getCurrentPosition();
      setLocation(position);
    } catch (error) {}
  }, []);

  const isHasPermissionCanBeCheck = useMemo(
    () => Boolean(hasPermission) === hasPermission,
    [hasPermission],
  );

  const checkGrantLocationPermission = async () => {
    const isLocationPermission = await requestPermission();
    if (
      hasPermission &&
      isLocationPermission !== Affirmatives.YES &&
      isLocationAccessPopupOpened
    ) {
      setTimeout(() => {
        setShowPermissionGranted(true);
      }, Timeout.timeout1Sec);
    }
  };

  const checkLocationPermission = async () => {
    const isLocationPermission = await requestPermission();
    if (
      isHasPermissionCanBeCheck &&
      !hasPermission &&
      isLocationPermission !== Affirmatives.YES
    ) {
      setIsLocationAccessPopupOpened(true);
      setAskLocationPermission(true);
    }
  };

  useEffect(() => {
    if (hasPermission) {
      fetchLocation();
      checkGrantLocationPermission();
    }
    setTimeout(() => {
      checkLocationPermission();
    }, Timeout.timeout4Sec);
  }, [hasPermission]);

  useEffect(() => {
    if (location) {
      const params = {
        page: CountInt.count1,
        limit: CountInt.count10,
        date: moment(dateForm).utc().format(DateFormat.YYYY_MM_DDTHH_mm_ss_z),
      };

      if (location?.latitude) {
        (params.lat = location?.latitude), (params.long = location?.longitude);
      }

      getNearByGame(params);
    }
  }, [date, location]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        clearData();
      };
    }, []),
  );

  useEffect(() => {
    if (selectedDate) {
      const selectedDateString = moment(selectedDate?.dateString);
      const daysDiff = selectedDateString.diff(moment().startOf('day'), 'days');
      setCount(daysDiff);
      setDateForm(selectedDateString);
      setDate(selectedDateString.format(DateFormat.ddd_MMM_DD));
    }
  }, [selectedDate]);

  useEffect(() => {
    setDateForm(moment().add(count, 'days'));
    setDate(moment().add(count, 'days').format(DateFormat.ddd_MMM_DD));
  }, [count]);
  const changeDate = days => {
    setCount(days);
  };

  useFetchLocation({ setLocation });
  const { searchedLocation, handleLocationSelect } = useHandleLocationSelect();
  const userProps = useUserTrackingProps();

  const { userData } = useGetUserDetails();
  const { willing_to_travel_miles } = userData ?? {};

  const [sliderValue, setSliderValue] = useState(
    willing_to_travel_miles ?? SliderValues.MIN,
  );
  useEffect(() => {
    if (location?.latitude && location?.longitude) {
      getFilteredCourtList(location);
    }
  }, [location]);
  useEffect(() => {
    setRequestLoadMore(false);
  }, [data]);
  useEffect(() => {
    if (searchedLocation) {
      setLocation(searchedLocation);
    }
  }, [searchedLocation]);

  useEffect(() => {
    if (
      nearByGameData &&
      nearByGameData.locations &&
      nearByGameData.locations.length
    ) {
      const courtsForMap = nearByGameData.locations.map(
        gameLocation => gameLocation.location,
      );
      setCourtData(courtsForMap);
    } else {
      setCourtData([]);
    }
  }, [nearByGameData]);

  const clearFilter = () => {
    GameFilterData.map(filters => {
      const filterContent = filters.content.map(filterOption => {
        filterOption.isSelected = false;
        return filterOption;
      });
      filters.content = filterContent;
      return filters;
    });
  };

  const createGame = () => {
    if (isGuestLogin) {
      setShowGuestModal(true);
    } else {
      navigate(BRACKET_PICKUP_PICKLEBALL);
    }
    amplitudeTrackEvent(amplitudeEvents.CREATE_GAME, userProps, {
      screenName: EXPLORE_FEED,
    });
  };

  const openMySchedule = () => {
    if (isGuestLogin) {
      setShowGuestModal(true);
    } else {
    }
  };

  const handleClose = () => {
    getFilteredCourtList(location);
    setIsVisibleGamesFilter(false);
  };

  const getFilteredCourtList = location => {
    let filterParam = '';
    GameFilterData.map(filters => {
      filters.content.map(filterOption => {
        if (filterOption.isSelected) {
          filterParam += `&${filters.apiKey}=${filterOption.apiValue}`;
        }
      });
    });
    if (skillLevel.min) {
      // if Skill selected
      filterParam += `&skill_min_level=${skillLevel.min}&skill_max_level=${skillLevel.max}`;
    }
    if (location?.latitude && location?.longitude) {
      const extraParam = `radius=${sliderValue}${filterParam}`;
      getGameCourtList(location.latitude, location.longitude, extraParam);
    }
  };

  const { t } = useTranslation();

  const { isLoading: isLocationFetching } = useFetchLocation({});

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

  const listFooterComponent = () => {
    return <View style={globalStyles.listBottomView} />;
  };

  const handleLoadMore = () => {
    if (!isLoadingMore && hasMore) {
      const params = {
        page: page + CountInt.count1,
        limit: CountInt.count10,
        date: moment(dateForm).utc().format(DateFormat.YYYY_MM_DDTHH_mm_ss_z),
      };
      if (location?.latitude) {
        (params.lat = location?.latitude), (params.long = location?.longitude);
      }
      getNearByGame(params);
    }
  };

  const noGameNearby = () =>
    location?.latitude ? (
      <TextButtonRow
        note={'Labels.exploreScreen.NoGame'}
        buttonName={'Labels.exploreScreen.CreateGame'}
        onButtonPress={createGame}
      />
    ) : null;

  const onSelectLocation = item => {
    setSelectedLocation(changeApiLocationObj(item.location));
    setGamesForLoc(item?.games ?? []);
    setIsVisibleGamesPopup(true);
    amplitudeTrackEvent(`${item} clicked`, userProps, {
      screenName: EXPLORE_FEED,
    });
  };

  const onPressGameCard = (
    gameId: string,
    isOrganizer: boolean,
    gameDayId: string,
  ) => {
    if (isGuestLogin) {
      setShowGuestModal(true);
    }
    else{
      navigate(GAME_DETAILS, {
        gameId: gameId,
        isOrganizer: isOrganizer,
        gameDayId: gameDayId,
        routeFrom: Labels.exploreScreen.nearByGames,
      });
    }
  };

  const renderGame = ({ item }) => {
    return <PublicGameCard 
      item={item} 
      onPressGameCard={()=>onPressGameCard(item?.uuid, item?.is_organizer, item?.next_game_day_id)} 
    />;
  };

  const listViewContent = () => (
    <View style={styles.listView}>
      <View style={styles.header}>
        <TouchableOpacity
        onPress={openMySchedule}
         style={styles.headerView}>
          <Text
            content="Labels.homeFeed.MySchedule"
            style={styles.headingText}
          />
          <ArrowRight />
        </TouchableOpacity>
        <TouchableOpacity onPress={createGame}>
          <Text
            content={'Labels.homeFeed.AddGame'}
            style={[styles.headingText, { color: Color.arcticLime }]}
          />
        </TouchableOpacity>
      </View>

      <FlatList
        contentContainerStyle={globalStyles.marginTop16}
        style={styles.marginBottom200}
        data={data ?? []}
        renderItem={renderGame}
        keyExtractor={({ index }) => index + ''}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={noGameNearby}
        onEndReachedThreshold={0.5}
        onEndReached={() => handleLoadMore()}
        ListFooterComponent={() =>
          isLoadingMore ? <PaginationFooter /> : null
        }
      />
    </View>
  );

  const mapViewContent = () => {
    return (
      <CustomMap
        location={location}
        radius={MapRadius}
        courts={courtsData ?? []}
        showBottomSheet={true}
        favCourtIds={[]}
        isFullScreenMap={true}
        isCurrentLocationMarker={false}
      />
    );
  };

  return (
    <View style={styles.container}>
      <CustomSearch
        handleLocationSelect={handleLocationSelect}
        toggleFilter={setIsVisibleGamesFilter}
        isFilterOpen={isVisibleGamesFilter}
        toggleListOrMapView={setIsListView}
        isListView={isListView}
        placeholder={'Labels.exploreScreen.SearchGames'}
      />
      {loading ? (
        <ActivityIndicatorComponent
          visible={requestLoadMore ? false : loading}
          withModal={false}
        />
      ) : (
        <>
          <View style={globalStyles.marginTop24} />
          {isListView ? listViewContent() : mapViewContent()}
        </>
      )}
      {!location?.latitude && !isLocationFetching && (
        <>
          <View style={styles.accessLocationContainer}>
            <LocationDeniedView
              handleGoToSetting={handleGoToSetting}
              buttonLabel={t('Labels.exploreScreen.AllowAccess')}
              title={t('Labels.exploreScreen.NoLocationGameText')}
            />
          </View>
        </>
      )}
      {isVisibleGamesPopup ? (
        <GameListPopup
          filterData={GameFilterData}
          selectedLocation={selectedLocation}
          handleClose={() => setIsVisibleGamesPopup(false)}
          showSignupModal={() => setShowGuestModal(true)}
          gameList={gamesForLoc}
        />
      ) : null}
      {isVisibleGamesFilter ? (
        <Filters
          filterData={GameFilterData}
          handleClose={handleClose}
          SkillLevelRangeData={ratingRangeData}
          setRatingRangeData={setRatingRangeData}
          isMultiSelection={true}
          sliderValue={sliderValue}
          setSliderValue={setSliderValue}
          setSkillLevel={setSkillLevel}
          clearFilter={clearFilter}
        />
      ) : null}
      {showGuestModal ? (
        <SignUpModal handleClose={() => setShowGuestModal(false)} />
      ) : null}
      {isListView ? (
        <View style={styles.footerContainer}>
          <TouchableOpacity onPress={() => changeDate(count - 1)}>
            <CircleBackButton icon={<LeftArrow />} />
          </TouchableOpacity>
          <CalendarDateComponent
            date={date}
            onPress={() => setShowDatePicker(true)}
          />
          <TouchableOpacity onPress={() => changeDate(count + 1)}>
            <CircleBackButton icon={<ArrowRight />} />
          </TouchableOpacity>
        </View>
      ) : null}
      <CalendarDateSelectModal
        onPressClose={() => setShowDatePicker(false)}
        isVisible={showDatePicker}
        initialDate={moment().toString()}
        onDayPress={(day: DateData) => {
          setSelectedDate(day);
          setShowDatePicker(false);
        }}
        markedDates={{
          [selectedDate?.dateString]: {
            selected: true,
            disableTouchEvent: true,
          },
        }}
        selectedTime={val =>
          setDateAndTime(moment(val).format(DateFormat.MMM_DD_YYY_h_MM_A))
        }
      />
    </View>
  );
};
export default GameFeed;
