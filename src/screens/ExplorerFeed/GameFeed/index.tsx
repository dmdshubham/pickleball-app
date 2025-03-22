import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, Linking, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import {
  Color,
  CountInt,
  DateFormat,
  Fonts,
  MapRadius,
  Percentages,
  SkillLevelRange,
  Spacing,
} from '../../../constants/common';
import TextButtonRow from '@components/TextButtonRow';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import { ArrowRight, Location_marker } from '@assets/images';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import GameListPopup from '../components/GameListPopup';
import ToggleButton from '@components/Button/ToggleButton';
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
import { BRACKET_PICKUP_PICKLEBALL, EXPLORE_FEED } from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useFriendsPlay } from '@redux/hooks/useFriendsPlay';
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
import { SliderValues } from '@enums/ENUM';
import CustomSearch from '@components/CustomSearch';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import LeftArrow from '@assets/images/leftArrow';
import CircleBackButton from '@components/CircleBackButton';
import CalendarDateComponent from '@components/CalendarDate';
import moment from 'moment-timezone';
import WhiteHeart from '@assets/images/whiteHeart';
import RatingRange from '@assets/images/ratingRange';
import AgeRate from '@assets/images/ageRate';
import Players from '@assets/images/players';
import ClubIcon from '@assets/images/clubIcon';
import Card from '@components/Card';
import { useNearByGame } from '@hooks/useNearByGame';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';

const GameFeed = () => {
  const [isVisibleGamesPopup, setIsVisibleGamesPopup] = useState(false);
  const [isVisibleFriendsPopup, setIsVisibleFriendsPopup] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState();
  const [gamesForLoc, setGamesForLoc] = useState([]);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const [isVisibleGamesFilter, setIsVisibleGamesFilter] = useState(false);
  const [courtsData, setCourtData] = useState([]);
  const [showGuestModal, setShowGuestModal] = useState(false);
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

  const { data, getNearByGame, loading, clearData } = useNearByGame();
  const isFocus = useIsFocused();
  useEffect(() => {
    const params = {
      page: CountInt.count1,
      limit: CountInt.count10,
      date: moment(dateForm).utc().format(DateFormat.YYYY_MM_DDTHH_mm_ss_z),
    };
    getNearByGame(params);
  }, [date]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        clearData();
      };
    }, []),
  );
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
  const { friendsLookingToPlayData, getFriendsLookingToPlay } =
    useFriendsPlay();
  const initialPageCount = 1;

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
    if (!friendsLookingToPlayData) {
      // If API not already hit in nearby
      !isGuestLogin && getFriendsLookingToPlay(initialPageCount);
    }
    return clearFilter();
  }, []);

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

  const toggleView = useCallback(() => {
    setIsListView(prevState => !prevState);
  }, []);

  const getNearByContent = () => {
    switch (nearByGameData?.total_game_count ?? 0) {
      case 0:
        return `No ${t('Labels.exploreScreen.Game')}s ${t('Labels.exploreScreen.NearBy')}`;
      case 1:
        return `1 ${t('Labels.exploreScreen.Game')} ${t('Labels.exploreScreen.NearBy')}`;
      default:
        return `${nearByGameData?.total_game_count} ${t('Labels.exploreScreen.Game')}s ${t('Labels.exploreScreen.NearBy')}`;
    }
  };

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

  const locationListHeader = () => {
    let profilePics = [];
    if (friendsLookingToPlayData?.data?.length) {
      profilePics = friendsLookingToPlayData.data.map(
        friendsData => friendsData.friends[0].profile_image,
      );
    }
    if (!profilePics.length) {
      return null;
    }
    return (
      <ProfileCircleHeader
        profileImages={profilePics}
        title={t('Labels.exploreScreen.People')}
        subTitle={t('Labels.exploreScreen.WantToPlay')}
        onPressHeader={() => setIsVisibleFriendsPopup(true)}
      />
    );
  };

  const listFooterComponent = () => {
    return <View style={globalStyles.listBottomView} />;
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

  const renderLocationCard = ({ item }: any) => {
    const locationDetails = {
      ...item.location,
      total_game_count: item?.games ? item?.games?.length : 0,
    };
    const gameLists = {
      location: locationDetails,
      games: item.games,
    };
    return (
      <LocationCard
        item={changeApiLocationObj(locationDetails)}
        onCardPress={() => {
          onSelectLocation(gameLists);
        }}
      />
    );
  };
  const renderGame = item => {
    return (
      <Card cardStyle={styles.cardContainer}>
        <View style={styles.viewContainer}>
          <Text
            content={moment(item?.next_game_day)
              .tz(moment.tz.guess())
              .format(DateFormat.ddd_MM_D_h_mmA_z)}
            numberOfLines={Spacing.small1}
            style={styles.subHeadingText}
          />
          <View style={styles.favView}>
            <WhiteHeart />
          </View>
        </View>
        <View style={styles.textView}>
          <RatingRange />
          <Text
            content={
              item?.rating_range_from === CountInt.countMinus1 ||
              item?.rating_range_to === CountInt.countMinus1
                ? 'Labels.setStatus.any'
                : item?.rating_range_from + ' - ' + item?.rating_range_to
            }
            style={styles.text}
          />
        </View>
        <View style={styles.textView}>
          <AgeRate />
          <Text
            content={
              item?.age_range_from === CountInt.countMinus1
                ? 'Labels.setStatus.any'
                : item?.age_range_from + ' - ' + item?.age_range_to
            }
            style={[styles.text, { fontFamily: Fonts.workSansMedium }]}
          />
        </View>
        <View style={styles.lastRow}>
          <View style={styles.textView}>
            <Players />
            <Text
              content={`${item?.players_count} ${t('Labels.brackets.players')}`}
              style={[styles.text, { fontFamily: Fonts.workSansMedium }]}
            />
          </View>
          <ClubIcon />
        </View>

        {item.location_description ? (
          <View style={styles.cardBottom}>
            <View style={styles.footerView}>
              <Location_marker
                color={Color.aquaMarine1}
                height={Spacing.large2}
                width={Spacing.large2}
              />
              <Text content={item.location_description} style={styles.text} />
            </View>
          </View>
        ) : (
          <View style={globalStyles.marginBottom11} />
        )}
      </Card>
    );
  };

  const listViewContent = () => (
    <View style={styles.listView}>
      <View style={styles.header}>
        <View style={styles.headerView}>
          <Text
            content="Labels.homeFeed.MySchedule"
            style={styles.headingText}
          />
          <ArrowRight />
        </View>
        <TouchableOpacity onPress={() => navigate(BRACKET_PICKUP_PICKLEBALL)}>
          <Text
            content={'Labels.homeFeed.AddGame'}
            style={[styles.headingText, { color: Color.arcticLime }]}
          />
        </TouchableOpacity>
      </View>

      <FlatList
        contentContainerStyle={globalStyles.marginTop16}
        style={styles.marginBottom200}
        data={data?.data ?? []}
        renderItem={({ item }) => renderGame(item)}
        keyExtractor={({ index }) => index + ''}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={locationListHeader}
        ListFooterComponent={listFooterComponent}
        ListEmptyComponent={noGameNearby}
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
      />
      {loading ? (
        <ActivityIndicatorComponent visible={loading} withModal={false} />
      ) : (
        <>
          <View style={globalStyles.marginTop24} />
          {isListView ? listViewContent() : mapViewContent()}
          {nearByGameData?.total_game_count > 0 ? (
            <ToggleButton
              isListView={isListView}
              toggleView={toggleView}
              bottomPosition={Spacing.large3}
            />
          ) : null}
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
      <View style={styles.footerContainer}>
        <TouchableOpacity onPress={() => changeDate(count - 1)}>
          <CircleBackButton icon={<LeftArrow />} />
        </TouchableOpacity>
        <CalendarDateComponent date={date} />
        <TouchableOpacity onPress={() => changeDate(count + 1)}>
          <CircleBackButton icon={<ArrowRight />} />
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default GameFeed;
