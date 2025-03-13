/* eslint-disable complexity */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Linking, View } from 'react-native';
import { styles } from './styles';
import NearbyGridView from '../NearbyGridView';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import PlayingFriendListPopup from '@screens/ExplorerFeed/components/PlayingFriendsPopup';
import { isGuestUser } from '@utils/authRoles';
import { useGetTournaments } from '@redux/hooks/useGetTournaments';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useTranslation } from 'react-i18next';
import { useExploreGame } from '@redux/hooks/useExploreGame';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import useLocationPermission from '@hooks/useLocationPermission';
import { getCurrentPosition } from '@utils/commonUtils';
import SignUpModal from '@components/SignUpModal';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { GAME_LIST, HOME_FEED } from '@constants/screens';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useFriendsPlay } from '@redux/hooks/useFriendsPlay';
import LocationModal from '@components/LocationModal';
import LocationGrantedPopup from '@components/LocationGrantedPopup';
import { Affirmatives, SliderValues } from '@enums/ENUM';
import { requestPermission, storeData } from '@utils/authUtils';
import { DateFormat, Keys, Length, Steps, Timeout } from '@constants/common';
import { isiOS } from '@constants/platform';
import {
  OPEN_APP_SETTINGS,
  OPEN_LOCATION_SETTINGS,
} from '@constants/settingConstants';
import { openSettings } from 'react-native-permissions';
import DeviceInfo from 'react-native-device-info';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { useGameRequest } from '@redux/hooks/useGameRequest';
import useFriendsPlaying from './hooks/useFriendsPlaying';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { useCalendarGameInfo } from '@redux/hooks/useCalendarGameInfo';
import { CalendarDateEvents } from '@types/common';
import HorizontalEventCalendar from './components/HorizontalCalendar';
import moment, { Moment } from 'moment';
import { useSendbirdChat } from '@sendbird/uikit-react-native';
import { ProfileCard } from '../ProfileCard';
import AdvertiseView from '../AdvertiseView';
import CardGrid from '../PaddleCards';
import GameCarousel from '../CreateGameCorousal/GameCarousel';
import { navigate } from '@utils/navUtils';
import * as screens from '@constants/screens';

const NearbyTab = ({ isRefreshing }: { isRefreshing: boolean }) => {
  const [isVisibleFriendsPlayingList, setIsVisibleFriendsPlayingList] =
    useState(false);
  const isGuestLogin = isGuestUser();
  const { getTournaments } = useGetTournaments();
  const [showGuestModal, setShowGuestModal] = useState(false);
  const { getGameCourtList, loading } = useExploreGame(); // For near by Games
  const [profileImages, setProfileImages] = useState<string[]>([]);
  const [location, setLocation] = useState();
  const userProps = useUserTrackingProps();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const initialPageCount = 1;

  const [askLocationPermission, setAskLocationPermission] = useState(false);
  const [showPermissionGranted, setShowPermissionGranted] = useState(false);
  const [isLocationAccessPopupOpened, setIsLocationAccessPopupOpened] =
    useState(false);

  const { getFriendsLookingToPlay } = useFriendsPlay();
  const { getGameRequests } = useGameRequest();
  const { handleFriendsPlaying, friendsPlayingList } = useFriendsPlaying();
  const [calendarEventsInfo, setCalendarEventsInfo] = useState<
    CalendarDateEvents[]
  >([]);
  const { CalenderEventGameInfo, fetchCalendarMonthEvents } =
    useCalendarGameInfo();
  const [currentDate, setCurrentDate] = useState<Moment>(moment());
  const { sdk, currentUser } = useSendbirdChat();

  useFetchLocation({ setLocation });

  const { userData } = useGetUserDetails();
  const { willing_to_travel_miles } = userData || {};

  const startDate = moment().subtract(2, DateFormat.days).utc().format();
  const endDate = moment().add(4, DateFormat.days).utc().format();

  useFocusEffect(
    useCallback(() => {
      if (!isGuestLogin) {
        fetchCalendarMonthEvents(startDate, endDate);
      }
    }, [currentDate]),
  );

  useEffect(() => {
    if (location) {
      getTournaments(
        location.latitude,
        location.longitude,
        willing_to_travel_miles ?? SliderValues.MIN,
      );
      const extraParam = `radius=${willing_to_travel_miles ?? SliderValues.MIN}`;
      getGameCourtList(
        // TODO: Will shift this API call to popup, only count API will be hit at this page.
        location.latitude,
        location.longitude,
        extraParam,
      );
      if (!isGuestLogin) {
        handleFriendsPlaying({
          latitude: location.latitude,
          longitude: location.longitude,
        });
      }
    }
  }, [location]);

  useEffect(() => {
    if (!isGuestLogin) {
      getFriendsLookingToPlay(initialPageCount);
      getGameRequests({ page: initialPageCount });
    }
  }, []);

  useEffect(() => {
    if (isRefreshing) {
      if (!isGuestLogin) {
        getFriendsLookingToPlay(initialPageCount);
        getGameRequests({ page: initialPageCount });
        if (location) {
          handleFriendsPlaying({
            latitude: location.latitude,
            longitude: location.longitude,
          });
          const extraParam = `radius=${willing_to_travel_miles ?? SliderValues.MIN}`;
          getGameCourtList(
            // TODO: Will shift this API call to popup, only count API will be hit at this page.
            location.latitude,
            location.longitude,
            extraParam,
          );
        }
        if (currentDate) {
          fetchCalendarMonthEvents(startDate, endDate);
        }
      }
    }
  }, [isRefreshing]);

  useEffect(() => {
    setCalendarEventsInfo(CalenderEventGameInfo);
  }, [CalenderEventGameInfo]);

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
  useEffect(() => {
    let profileImages: string[] = [];
    if (friendsPlayingList && friendsPlayingList.data.length) {
      profileImages =
        friendsPlayingList &&
        friendsPlayingList.data.map(item => item.profile_image);
    }
    setProfileImages(profileImages);
  }, [friendsPlayingList]);
  useEffect(() => {
    if (hasPermission) {
      fetchLocation();
      checkGrantLocationPermission();
    }
    setTimeout(() => {
      checkLocationPermission();
    }, Timeout.timeout4Sec);
  }, [hasPermission]);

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

  const getTitle = () => {
    return profileImages?.length > Length.length1
      ? t('Labels.homeFeed.Friends')
      : t('Labels.exploreScreen.friend');
  };
  const handleOnPress = item => {
    console.log('🚀 ~ NearbyTab ~ item:', item);
    if (item?.heading === 'Games') {
      navigate(GAME_LIST);
    } else if (item?.heading === 'Courts') {
      navigate(screens.GAME_FEED); // Explore Tab if not yet opened.
      setTimeout(() => {
        navigate(screens.EXPLORE_FEED);
      }, 0);
    }
  };
  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicatorComponent visible={loading && isFocused} />
      ) : (
        <>
          {userData && userData?.profile_step < Steps.Step7 ? (
            <ProfileCard />
          ) : null}
          {!isGuestLogin ? (
            <HorizontalEventCalendar events={calendarEventsInfo} />
          ) : null}
          <CardGrid handleOnPress={handleOnPress} />
          <NearbyGridView />
          <AdvertiseView />
          {!isGuestLogin && profileImages?.length > Length.length0 ? (
            <View style={styles.friendsPlaying}>
              <ProfileCircleHeader
                profileImages={profileImages}
                title={getTitle()}
                subTitle={t('Labels.homeFeed.Playing')}
                onPressHeader={() => {
                  amplitudeTrackEvent(
                    `${t('Labels.homeFeed.Friends')} ${t('Labels.homeFeed.Playing')} clicked`,
                    userProps,
                    {
                      screenName: HOME_FEED,
                    },
                  );
                  setIsVisibleFriendsPlayingList(true);
                }}
              />
            </View>
          ) : null}
          {/** time being removing this as per nick suggestion */}
          {/* <NearbyHorizontalList
            showSignupModal={() => setShowGuestModal(true)}
          /> */}
          {isVisibleFriendsPlayingList ? (
            <PlayingFriendListPopup
              profileImages={profileImages}
              friendsPlayingList={friendsPlayingList?.data}
              handleClose={() => setIsVisibleFriendsPlayingList(false)}
              headerTitle={getTitle()}
              headerSubTitle={t('Labels.homeFeed.PlayingPickleball')}
            />
          ) : null}
          <GameCarousel />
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
    </View>
  );
};
export default NearbyTab;
