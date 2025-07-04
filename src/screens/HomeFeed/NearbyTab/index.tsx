import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Linking, ScrollView, View } from 'react-native';
import { styles } from './styles';
import { useFetchLocation } from '@hooks/useFetchLocation';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import useLocationPermission from '@hooks/useLocationPermission';
import { calculateRadiusInMeter, getCurrentPosition } from '@utils/commonUtils';
import SignUpModal from '@components/SignUpModal';
import { EVENTS_TOURNEY } from '@constants/screens';
import LocationModal from '@components/LocationModal';
import LocationGrantedPopup from '@components/LocationGrantedPopup';
import { Affirmatives, BracketBuilderEnum, PaddleCards } from '@enums/ENUM';
import { requestPermission, storeData } from '@utils/authUtils';
import { CountInt, Keys, pickupGameViewType, Timeout } from '@constants/common';
import { isiOS } from '@constants/platform';
import {
  OPEN_APP_SETTINGS,
  OPEN_LOCATION_SETTINGS,
} from '@constants/settingConstants';
import { openSettings } from 'react-native-permissions';
import DeviceInfo from 'react-native-device-info';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import GameList from '../UpcomingGames';
import HorizontalRule from '@components/HorizontalRule';
import AdvertiseView from '../AdvertiseView';
import CardGrid from '../PaddleCards';
import GameCarousel from '../CreateGameCorousal/GameCarousel';
import { navigate } from '@utils/navUtils';
import * as screens from '@constants/screens';
import useUpcomingGame from '../NewsTab/hooks/useUpcomingGame';
import { useHomeFeedStats } from '@redux/hooks/useHomeFeedStats';
import { Labels } from '@constants/labels';
import HomeAdBanner from '../HomeAdBanner';
import { isGuestUser } from '@utils/authRoles';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';
import { useGetAdvertise } from '@redux/hooks/useGetAdvertise';
import { useGetZones } from '@redux/hooks/useGetZones';
import { useDispatch } from 'react-redux';
import { removeadvertiseData } from '@redux/reducers/getAdvertiseSlice';
import { useGameFilters } from '@redux/hooks/useGameFilters';
import { useCourtsFilters } from '@redux/hooks/useCourtsFilters';
import { useFriendsFilters } from '@redux/hooks/useFriendsFilters';
import globalStyles from '@styles/globalStyles';
import FreeGameView from '../UpcomingGames/CreateNewGameView';

const NearbyTab = () => {
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const isFocused = useIsFocused();

  const [askLocationPermission, setAskLocationPermission] = useState(false);
  const [showPermissionGranted, setShowPermissionGranted] = useState(false);
  const [isLocationAccessPopupOpened, setIsLocationAccessPopupOpened] =
    useState(false);

  useFetchLocation({ setLocation });
  const isGuestLogin = isGuestUser();

  const { fetchHomeFeedStats, statsData } = useHomeFeedStats();
  const { getPickupUpcomingGameData, loading } = useUpcomingGame();

  const { sliderValue: gameSliderValue } = useGameFilters();
  const { sliderValue: courtSliderValue } = useCourtsFilters();
  const { sliderValue: friendsLookingSliderValue } = useFriendsFilters();

  const pickupParams = {
    page: CountInt.count1,
    limit: CountInt.count10,
    view: pickupGameViewType.upcomingGames,
  };
  const { customerInfo } = useRevenueCatHook();
  const activeSubscriptions = customerInfo?.activeSubscriptions || [];
  const isSubscribed = activeSubscriptions.length > 0;

  const { getAd } = useGetAdvertise();
  const { zonesData } = useGetZones();
  const dispatch = useDispatch();

  useEffect(() => {
    if (zonesData?.length > 0) {
      dispatch(removeadvertiseData());
      getMultipleAds();
    }
  }, [zonesData]);

  const getMultipleAds = () => {
    zonesData.forEach(zone => {
      getAd(zone.id);
    });
  };

  useFocusEffect(
    useCallback(() => {
      if (!isGuestLogin) {
        getPickupUpcomingGameData(pickupParams);
      }
      if (location) {
        fetchHomeFeedStats({
          lat: location?.latitude,
          long: location?.longitude,
          radius_game: Math.round(gameSliderValue),
          radius_court: calculateRadiusInMeter(courtSliderValue),
          radius_looking_to_play: Math.round(friendsLookingSliderValue),
        });
      }
    }, [
      location,
      gameSliderValue,
      courtSliderValue,
      friendsLookingSliderValue,
    ]),
  );

  const { hasPermission } = useLocationPermission();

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
    //if (isRefreshing) {
    if (location?.latitude && location?.longitude) {
      fetchHomeFeedStats({
        lat: location?.latitude,
        long: location?.longitude,
        radius_game: Math.round(gameSliderValue),
        radius_court: calculateRadiusInMeter(courtSliderValue),
        radius_looking_to_play: Math.round(friendsLookingSliderValue),
      });
    }
    //}
  }, [
    //isRefreshing,
    location,
    gameSliderValue,
    courtSliderValue,
    friendsLookingSliderValue,
  ]);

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

  const closeGrantedPopUp = async () => {
    storeData(Keys.LOCATION_PERMISSION, Affirmatives.YES);
    setShowPermissionGranted(false);
  };

  const closePermissionPopUp = () => {
    setAskLocationPermission(false);
  };

  const handleMayBeLater = async () => {
    storeData(Keys.LOCATION_PERMISSION, Affirmatives.YES);
    closePermissionPopUp();
  };

  const handleAllow = async () => {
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
    } finally {
      closePermissionPopUp();
    }
  };

  const handleOnPress = item => {
    switch (item?.heading) {
      case PaddleCards.GAMES:
        navigate(screens.GAME_FEED);
        setTimeout(() => {
          navigate(screens.EXPLORE_FEED, {
            tabName: Labels.exploreScreen.Games,
          });
        }, Timeout.timeout0);

        break;

      case PaddleCards.COURTS: {
        navigate(screens.GAME_FEED);
        setTimeout(() => {
          navigate(screens.EXPLORE_FEED, {
            tabName: Labels.exploreScreen.CourtAndClub,
          });
        }, Timeout.timeout0);

        break;
      }
      case PaddleCards.GAME:
        if (isGuestLogin) {
          setShowGuestModal(true);
          return;
        }
        navigate(screens.MY_GAMES, { showTab: BracketBuilderEnum.INVITES });
        break;
      case PaddleCards.EVENTS:
        navigate(EVENTS_TOURNEY);
        break;
      case PaddleCards.LOOKING:
        navigate(screens.GAME_FEED);
        setTimeout(() => {
          navigate(screens.EXPLORE_FEED, {
            tabName: Labels.exploreScreen.LookingToPlay,
          });
        }, Timeout.timeout0);
        break;
      case PaddleCards.CLUBS: {
        navigate(screens.GAME_FEED);
        setTimeout(() => {
          navigate(screens.EXPLORE_FEED, {
            tabName: Labels.exploreScreen.CourtAndClub,
          });
        }, Timeout.timeout0);

        break;
      }
      default:
        break;
    }
  };

  return (
    <ScrollView style={styles.container}>
      {loading ? (
        <ActivityIndicatorComponent visible={loading && isFocused} />
      ) : (
        <>
          <FreeGameView />
          <GameList />
          <View style={globalStyles.marginTop16} />
          <CardGrid handleOnPress={handleOnPress} statsData={statsData} />
          {!isSubscribed && !isGuestLogin ? <AdvertiseView /> : null}
          <HomeAdBanner />
          {/* <GameCarousel /> */}
          {showGuestModal ? (
            <SignUpModal handleClose={() => setShowGuestModal(false)} />
          ) : null}
          <View style={styles.bottomContainer} />
        </>
      )}
      {askLocationPermission && (
        <LocationModal
          handleMayBeLater={handleMayBeLater}
          handleAllow={handleAllow}
        />
      )}

      {showPermissionGranted && (
        <LocationGrantedPopup handleContinue={closeGrantedPopUp} />
      )}
    </ScrollView>
  );
};

export default NearbyTab;
