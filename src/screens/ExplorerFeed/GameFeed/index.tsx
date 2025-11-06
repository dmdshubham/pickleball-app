/* eslint-disable complexity */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { createStyles } from './styles';
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import {
  CountInt,
  DateFormat,
  Length,
  MapRadius,
  PointValue,
  Timeout,
  UnitOfTime,
} from '../../../constants/common';
import { ArrowRight } from '@assets/images';
import CustomMap from '@components/CustomMap';
import { useFetchLocation } from '@hooks/useFetchLocation';
import SignUpModal from '@components/SignUpModal';
import { useTranslation } from 'react-i18next';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { navigate } from '@utils/navUtils';
import { isGuestTokenUser, isGuestUser } from '@utils/authRoles';
import {
  BRACKET_PICKUP_PICKLEBALL,
  EXPLORE_FEED,
  GAME_DETAILS,
  GAME_FEED,
  SCHEDULE,
  SCRAMBLE_BASIC_INFO,
} from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import LocationDeniedView from '@components/LocationDeniedView';
import { Affirmatives, CourtViewType } from '@enums/ENUM';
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
import { getCurrentPosition, handleGoToSetting } from '@utils/commonUtils';
import { requestPermission } from '@utils/authUtils';
import GameFilters from '@components/Filters/GameFilters';
import { useGameFilters } from '@redux/hooks/useGameFilters';
import useLocationPermission from '@hooks/useLocationPermission';
import { useTheme } from '@styles/theme/ThemeProvider';
import EmptyCourt from '@components/EmptyCourt';

// eslint-disable-next-line complexity
const GameFeed = () => {
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const [isVisibleGamesFilter, setIsVisibleGamesFilter] = useState(false);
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
  const [searchText, setSearchText] = useState<string>('');
  const [isLocationSelected, setIsLocationSelected] = useState<boolean>(false);
  useFetchLocation({ setLocation });
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const userProps = useUserTrackingProps();
  const isGuestLogin = isGuestUser();
  const isGuestTokenLogin = isGuestTokenUser();
  const { hasPermission } = useLocationPermission();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [count, setCount] = useState(0);
  const [date, setDate] = useState(moment().format(DateFormat.ddd_MMM_DD));
  const [dateForm, setDateForm] = useState(
    moment().utc().format(DateFormat.YYYY_MM_DDTHH_mm_ss_z),
  );
  const [refreshKey, setRefreshKey] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const {
    data,
    getNearByGame,
    loading,
    clearData,
    isLoadingMore,
    page,
    hasMore,
  } = useNearByGame();

  // Memoize data to ensure FlatList re-renders when data changes
  const memoizedData = useMemo(() => {
    setRefreshKey(prev => prev + CountInt.count1); // Force FlatList refresh
    return data || [];
  }, [data]);

  const {
    selectedGameTypes,
    ageRange,
    ratingRange,
    duprCountMatchesValue,
    sliderValue,
  } = useGameFilters();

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
    if (location && !isLocationSelected && location?.latitude) {
      getFilteredGames(location);
    }
  }, [date, location, searchText, dateForm]);

  useEffect(() => {
    if (selectedLocation && selectedLocation?.latitude) {
      getFilteredGames(selectedLocation);
    }
  }, [selectedLocation, dateForm]);

  const getFilteredGames = (location, pageNum = CountInt.count1) => {
    const filterParams = getFilterParams();
    const params = {
      page: pageNum,
      limit: CountInt.count10,
      date: moment(dateForm)
        .startOf(UnitOfTime.day)
        .utc()
        .format(DateFormat.YYYY_MM_DDTHH_mm_ss_z),
      lat: selectedLocation?.latitude || location?.latitude,
      long: selectedLocation?.longitude || location?.longitude,
      filterParam: filterParams,
    };
    getNearByGame(params);
  };

  useFocusEffect(
    useCallback(() => {
      clearData();
      return () => {};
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

  useEffect(() => {
    setRequestLoadMore(false);
  }, [data]);

  const createGame = () => {
    if (isGuestLogin) {
      setShowGuestModal(true);
    } else {
      navigate(SCRAMBLE_BASIC_INFO, {
        isEdit: false,
        gameFormatId: '',
        routeFrom: Labels.exploreScreen.nearByGames,
        bracket_format_id: CountInt.count4,
      });
    }
    amplitudeTrackEvent(amplitudeEvents.CREATE_GAME, userProps, {
      screenName: EXPLORE_FEED,
    });
  };

  const openMySchedule = () => {
    if (isGuestLogin && !isGuestTokenLogin) {
      setShowGuestModal(true);
    } else {
      navigate(SCHEDULE);
    }
  };

  const getFilterParams = () => {
    let filterParam = '';
    if (sliderValue) {
      filterParam += `&radius=${Math.floor(sliderValue)}`;
    }
    if (searchText && !isLocationSelected) {
      filterParam += `&search=${searchText}`;
    }
    if (ageRange?.length) {
      filterParam += `&age_from=${ageRange[0]}&age_to=${ageRange[1]}`;
    }
    if (ratingRange?.length) {
      filterParam += `&rating_from=${ratingRange[0]}&rating_to=${ratingRange[1]}`;
    }
    if (selectedGameTypes?.length) {
      selectedGameTypes.map(gameType => {
        filterParam += `&format_ids=${gameType}`;
      });
    }
    if (duprCountMatchesValue) {
      filterParam += `&dupr=${duprCountMatchesValue}`;
    }
    return filterParam;
  };

  const handleClose = () => {
    setIsVisibleGamesFilter(false);
    if (location && location?.latitude) {
      getFilteredGames(location);
    }
  };

  const { t } = useTranslation();

  const { isLoading: isLocationFetching } = useFetchLocation({
    setLocation,
  });

  const handleLoadMore = () => {
    if (memoizedData.length === Length.length0) {
      return;
    }
    let newLocation = null;
    if (selectedLocation && selectedLocation?.latitude) {
      newLocation = selectedLocation;
    } else if (location && !isLocationSelected && location?.latitude) {
      newLocation = location;
    }
    if (!isLoadingMore && hasMore && newLocation && newLocation?.latitude) {
      getFilteredGames(newLocation, page + CountInt.count1);
    }
  };

  const noGameNearby = () =>
    location?.latitude ? (
      <EmptyCourt
        title={t('Labels.addCourt.noGamesMode', {
          miles: sliderValue,
        })}
        noCourtsMode={true}
        onChangeFilters={() => setIsVisibleGamesFilter(true)}
      />
    ) : null;

  const onPressGameCard = (
    gameId: string,
    isOrganizer: boolean,
    gameDayId: string,
  ) => {
    navigate(BRACKET_PICKUP_PICKLEBALL, {
      screen: GAME_DETAILS,
      params: {
        gameId: gameId,
        isOrganizer: isOrganizer,
        gameDayId: gameDayId,
        routeFrom: GAME_FEED,
      },
    });
  };

  const renderGame = useCallback(({ item }) => {
    return (
      <PublicGameCard
        item={item}
        onPressGameCard={() =>
          onPressGameCard(
            item?.uuid,
            item?.is_organizer,
            item?.next_game_day_id,
          )
        }
      />
    );
  }, []);

  const listViewContent = () => (
    <View style={styles.listView}>
      {!isDropdownOpen && (
        <View style={styles.header}>
          <TouchableOpacity onPress={openMySchedule} style={styles.headerView}>
            <Text
              content="Labels.homeFeed.MySchedule"
              style={styles.headingText}
            />
            <ArrowRight fill={theme.colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={createGame}>
            <Text
              content={'Labels.homeFeed.AddGame'}
              style={[styles.headingText, { color: theme.colors.primary }]}
            />
          </TouchableOpacity>
        </View>
      )}
      <FlatList
        contentContainerStyle={[styles.gameListStyle]}
        style={styles.marginBottom200}
        data={memoizedData}
        renderItem={renderGame}
        extraData={`${refreshKey}-${memoizedData.length}`}
        keyExtractor={(item, index) =>
          `game-${item?.uuid || item?.id || index}-${refreshKey}`
        }
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={isLoadingMore ? null : noGameNearby}
        onEndReachedThreshold={PointValue.point2_5}
        onEndReached={() => handleLoadMore()}
        ListFooterComponent={() =>
          isLoadingMore ? <PaginationFooter /> : null
        }
        updateCellsBatchingPeriod={Timeout.timeout50}
        initialNumToRender={CountInt.count10}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );

  const mapViewContent = () => {
    return (
      <View style={globalStyles.flex1}>
        <CustomMap
          location={selectedLocation || location}
          radius={MapRadius}
          courts={memoizedData}
          showBottomSheet={true}
          favCourtIds={[]}
          isFullScreenMap={true}
          type={CourtViewType.GAME}
          isCurrentLocationMarker={false}
          mapStyle={globalStyles.marginBottom64}
          handleLocationSelect={handleLocationSelect}
        />
      </View>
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
        setSearchText={setSearchText}
        setIsLocationSelected={setIsLocationSelected}
        setIsDropdownOpen={setIsDropdownOpen}
      />
      <ActivityIndicatorComponent
        withFullScreenOverlay={true}
        visible={requestLoadMore ? false : loading}
        withModal={true}
      />
      {isDropdownOpen && <View style={styles.dropdownContainer} />}

      {!location?.latitude && !isLocationFetching && !hasPermission ? (
        <View style={styles.accessLocationContainer}>
          <LocationDeniedView
            handleGoToSetting={handleGoToSetting}
            buttonLabel={t('Labels.exploreScreen.AllowAccess')}
            title={t('Labels.exploreScreen.NoLocationGameText')}
          />
        </View>
      ) : (
        <>
          <View style={globalStyles.marginTop24} />
          {isListView ? listViewContent() : mapViewContent()}
        </>
      )}
      {isVisibleGamesFilter ? <GameFilters handleClose={handleClose} /> : null}
      {showGuestModal ? (
        <SignUpModal handleClose={() => setShowGuestModal(false)} />
      ) : null}
      {isListView && !loading ? (
        <View style={styles.footerContainer}>
          <TouchableOpacity onPress={() => changeDate(count - 1)}>
            <CircleBackButton
              icon={<LeftArrow fill={theme.colors.primary} />}
            />
          </TouchableOpacity>
          <CalendarDateComponent
            date={date}
            onPress={() => setShowDatePicker(true)}
          />
          <TouchableOpacity onPress={() => changeDate(count + 1)}>
            <CircleBackButton
              icon={<ArrowRight fill={theme.colors.primary} />}
            />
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
