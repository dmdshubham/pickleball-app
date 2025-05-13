/* eslint-disable complexity */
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
  Timeout,
} from '../../../constants/common';
import TextButtonRow from '@components/TextButtonRow';
import { ArrowRight } from '@assets/images';
import CustomMap from '@components/CustomMap';
import { useFetchLocation } from '@hooks/useFetchLocation';
import SignUpModal from '@components/SignUpModal';
import { useTranslation } from 'react-i18next';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { navigate } from '@utils/navUtils';
import { isGuestUser } from '@utils/authRoles';
import {
  BRACKET_PICKUP_PICKLEBALL,
  EXPLORE_FEED,
  GAME_DETAILS,
  SCHEDULE,
} from '@constants/screens';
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
import GameFilters from '@components/Filters/GameFilters';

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
  const [selectedGameTypes, setSelectedGameTypes] = useState<number[]>([]);
  const [ageRange, setAgeRange] = useState<number[]>([]);
  const [ratingRange, setRatingRange] = useState<number[]>([]);
  const [isDuprCountMatches, setIsDuprCountMatches] = useState(false);
  const [searchText, setSearchText] = useState<string>('');
  const [isLocationSelected, setIsLocationSelected] = useState<boolean>(false);
  useFetchLocation({ setLocation });
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const userProps = useUserTrackingProps();

  const [sliderValue, setSliderValue] = useState(SliderValues.DEFAULT);
  const isGuestLogin = isGuestUser();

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
    if (location && !isLocationSelected) {
      getFilteredGames(location);
    }
  }, [date, location, searchText]);

  useEffect(() => {
    if (selectedLocation && selectedLocation.latitude) {
      getFilteredGames(selectedLocation);
    }
  }, [selectedLocation]);

  const getFilteredGames = (location, pageNum = CountInt.count1) => {
    const filterParams = getFilterParams();
    const params = {
      page: pageNum,
      limit: CountInt.count10,
      date: moment(dateForm).utc().format(DateFormat.YYYY_MM_DDTHH_mm_ss_z),
      lat: location?.latitude,
      long: location?.longitude,
      filterParam: filterParams,
    };
    getNearByGame(params);
  };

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

  useEffect(() => {
    setRequestLoadMore(false);
  }, [data]);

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
    if (isDuprCountMatches) {
      filterParam += `&is_dupr=${isDuprCountMatches}`;
    }
    return filterParam;
  };

  const handleClose = () => {
    setIsVisibleGamesFilter(false);
    getFilteredGames(location);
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

  const handleLoadMore = () => {
    if (!isLoadingMore && hasMore) {
      getFilteredGames(location, page + CountInt.count1);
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

  const onPressGameCard = (
    gameId: string,
    isOrganizer: boolean,
    gameDayId: string,
  ) => {
    if (isGuestLogin) {
      setShowGuestModal(true);
    } else {
      navigate(GAME_DETAILS, {
        gameId: gameId,
        isOrganizer: isOrganizer,
        gameDayId: gameDayId,
        routeFrom: Labels.exploreScreen.nearByGames,
      });
    }
  };

  const renderGame = ({ item }) => {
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
  };

  const listViewContent = () => (
    <View style={styles.listView}>
      <View style={styles.header}>
        <TouchableOpacity onPress={openMySchedule} style={styles.headerView}>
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
        courts={[]}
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
        setSearchText={setSearchText}
        setIsLocationSelected={setIsLocationSelected}
      />

      {!location?.latitude && !isLocationFetching ? (
        <View style={styles.accessLocationContainer}>
          <LocationDeniedView
            handleGoToSetting={handleGoToSetting}
            buttonLabel={t('Labels.exploreScreen.AllowAccess')}
            title={t('Labels.exploreScreen.NoLocationGameText')}
          />
        </View>
      ) : (
        <>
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
            <View style={styles.accessLocationContainer}>
              <LocationDeniedView
                handleGoToSetting={handleGoToSetting}
                buttonLabel={t('Labels.exploreScreen.AllowAccess')}
                title={t('Labels.exploreScreen.NoLocationGameText')}
              />
            </View>
          )}

          {isVisibleGamesFilter ? (
            <GameFilters
              sliderValue={sliderValue}
              setSliderValue={setSliderValue}
              handleClose={handleClose}
              selectedGameTypes={selectedGameTypes}
              setSelectedGameTypes={setSelectedGameTypes}
              selectedAgeRange={ageRange}
              setAgeRange={setAgeRange}
              selectedRatingRange={ratingRange}
              setRatingRange={setRatingRange}
              isDuprCountMatches={isDuprCountMatches}
              setIsDuprCountMatches={setIsDuprCountMatches}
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
        </>
      )}
      {isVisibleGamesFilter ? (
        <GameFilters
          sliderValue={sliderValue}
          setSliderValue={setSliderValue}
          handleClose={handleClose}
          selectedGameTypes={selectedGameTypes}
          setSelectedGameTypes={setSelectedGameTypes}
          selectedAgeRange={ageRange}
          setAgeRange={setAgeRange}
          selectedRatingRange={ratingRange}
          setRatingRange={setRatingRange}
          isDuprCountMatches={isDuprCountMatches}
          setIsDuprCountMatches={setIsDuprCountMatches}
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
