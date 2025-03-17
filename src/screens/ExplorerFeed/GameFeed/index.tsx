/* eslint-disable complexity */
import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, Linking, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import {
  FontSizes,
  Fonts,
  MapRadius,
  SkillLevelRange,
  Spacing,
} from '../../../constants/common';
import TextButtonRow from '@components/TextButtonRow';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import { FilterImg } from '@assets/images';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import GameListPopup from '../components/GameListPopup';
import FriendListPopup from '../components/FriendsListPopup';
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
import { GamesProps } from './types';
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
import NoLocationGame from '@assets/images/noLocationGame';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { SliderValues } from '@enums/ENUM';
import CustomSearch from '@components/CustomSearch';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';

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
  const { getGameCourtList, nearByGameData, loading } = useExploreGame();
  const isGuestLogin = isGuestUser();
  const [ratingRangeData, setRatingRangeData] = useState(
    JSON.parse(JSON.stringify(SkillLevelRange)),
  );
  const [skillLevel, setSkillLevel] = useState<{ min?: string; max?: string }>({
    min: '',
    max: '',
  });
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
    if (searchedLocation) setLocation(searchedLocation);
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
    if (!profilePics.length) return null;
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

  const listViewContent = () => (
    <View style={styles.listView}>
      <View style={styles.hrFlex}>
        <Text
          content={getNearByContent()}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge2}
          style={globalStyles.header2}
        />
        <TouchableOpacity
          onPress={() => {
            setIsVisibleGamesFilter(true);
            amplitudeTrackEvent(amplitudeEvents.FILTER, userProps, {
              screenName: EXPLORE_FEED,
            });
          }}>
          <FilterImg />
        </TouchableOpacity>
      </View>
      <FlatList
        data={nearByGameData?.locations ?? []}
        extraData={nearByGameData?.locations ?? []}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderLocationCard}
        ListHeaderComponent={locationListHeader}
        ListFooterComponent={listFooterComponent}
        ListEmptyComponent={noGameNearby}
        contentContainerStyle={styles.flatlistStyle}
        showsVerticalScrollIndicator={false}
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
      <CustomSearch handleLocationSelect={handleLocationSelect} />
      {loading ? (
        <ActivityIndicatorComponent visible={loading} withModal={false} />
      ) : (
        <>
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
          <NoLocationGame />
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
          selectedLocation={selectedLocation}
          handleClose={() => setIsVisibleGamesPopup(false)}
          showSignupModal={() => setShowGuestModal(true)}
          gameList={gamesForLoc}
        />
      ) : null}
      {isVisibleFriendsPopup ? (
        <FriendListPopup handleClose={() => setIsVisibleFriendsPopup(false)} />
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
    </View>
  );
};
export default GameFeed;
