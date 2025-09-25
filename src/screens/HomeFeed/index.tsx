import React, { useEffect, useState } from 'react';
import { Platform, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { isGuestTokenUser, isGuestUser } from '@utils/authRoles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useSchedule } from '@redux/hooks/useSchedule';
import HomeFeedNew from './HomeFeedNew';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';
import { useNetInfo } from '@react-native-community/netinfo';
import { useDispatch, useSelector } from 'react-redux';
import { CountInt, pickupGameViewType, Timeout } from '@constants/common';
import { usePickupInvites } from '@redux/hooks/usePickupInvites';
import { getHostedGames } from '@redux/reducers/hostedGamesSlice';
import { pickupUpcomingGameParams } from './NewsTab/hooks/useUpcomingGame';
import { getUnreadNotification } from '@screens/Notifications/reducers/getUnreadNotificationSlice';
import { RootState } from '@redux/store';
import { getStatusNameById } from '@utils/commonUtils';
import { GetNotificationListProps } from '@apis/Types';
import { AppDispatch } from '@redux/store';
import { getUserStatus } from '@redux/reducers/statusSlice';
import { getAvailableTime } from '@screens/ProfileAvailability/reducers/getAvailableTimeSlice';
import { getPickupUpcomingGame } from './NewsTab/reducers/upcomingGameSlice';
import useLocationPermission from '@hooks/useLocationPermission';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { requestNotificationPermission } from '@utils/notificationHandler';

const HomeFeed = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { getUserDetailAPI } = useGetUserDetails();
  const { clearScheduleData } = useSchedule();
  const isFocused = useIsFocused();
  const isGuestLogin = isGuestUser();
  const netInfo = useNetInfo();
  const isGuestTokenLogin = isGuestTokenUser();
  const [userStatus, setUserStatus] = useState<string | null>('');
  const [mainLoading, setMainLoading] = useState<boolean>(false);
  const dispatch: AppDispatch = useDispatch();
  const { fetchPickupInvitations } = usePickupInvites();
  const { updateLoadHomeFeed, hasLoadHomeFeed } = useLocationPermission();
  const status = useSelector(
    (state: RootState) =>
      state?.reducer?.userStatus?.status?.status || CountInt.count0,
  );

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setMainLoading(true);
        // always call hosted games
        const hostedGamesPromise = dispatch(getHostedGames());
        // conditional parallel calls for first load
        let firstLoadPromises: Promise<unknown>[] = [];
        if (!hasLoadHomeFeed) {
          firstLoadPromises = [
            dispatch(getUserStatus()),
            dispatch(getAvailableTime()),
            getUserDetailAPI(),
          ];
        }
        // pickup upcoming games
        const upcomingPickupParams: pickupUpcomingGameParams = {
          page: CountInt.count1,
          limit: CountInt.count10,
          view: pickupGameViewType.upcomingGames,
        };
        const pickupUpcomingPromise = dispatch(
          getPickupUpcomingGame(upcomingPickupParams),
        );
        // pickup invitations
        const pickupInvitationPromise = fetchPickupInvitations(
          CountInt.count1,
          CountInt.count10,
        );
        // notifications
        const notificationParams: GetNotificationListProps = {
          limit: CountInt.count100,
          page: CountInt.count1,
          is_saved: false,
          status: 'unread',
        };
        const notificationPromise = dispatch(
          getUnreadNotification(notificationParams),
        );
        // run everything in parallel
        await Promise.all([
          hostedGamesPromise,
          pickupUpcomingPromise,
          pickupInvitationPromise,
          notificationPromise,
          ...firstLoadPromises,
        ]);
        updateLoadHomeFeed(true);
      } catch (err) {
        console.error('fetchInitialData error:', err);
      } finally {
        setMainLoading(false);
      }
    };

    const fetchInitialDataGuest = async () => {
      setMainLoading(true);
      await fetchPickupInvitations(CountInt.count1, CountInt.count10);
      setMainLoading(false);
    };

    clearScheduleData();
    if (netInfo?.isConnected && isGuestTokenLogin && isFocused) {
      fetchInitialDataGuest();
    } else if (netInfo?.isConnected && !isGuestLogin && isFocused) {
      fetchInitialData();
    }
  }, [isFocused, netInfo?.isConnected]);

  useEffect(() => {
    setUserStatus(getStatusNameById(status));
  }, [status]);

  useEffect(() => {
    setTimeout(async () => {
      await requestNotificationPermission();
      await requestLocationPermission();
    }, Timeout.timeoutHalfSec);
  }, []);

  const requestLocationPermission = async () => {
    const permission = Platform.select({
      ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
    });
    const result = await check(permission);
    if (result === RESULTS.GRANTED) {
      return true;
    } else if (result === RESULTS.DENIED) {
      const requestResult = await request(permission);
      if (requestResult === RESULTS.GRANTED) {
        return true;
      } else {
        return false;
      }
    }
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <HomeFeedNew userStatus={userStatus} loading={mainLoading} />
      </View>
    </CommonSafeAreaView>
  );
};

export default HomeFeed;
