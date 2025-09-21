import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { isGuestTokenUser, isGuestUser } from '@utils/authRoles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useUserStatus } from '@redux/hooks/useUserStatus';
import { useGetAvailableTime } from '@screens/ProfileAvailability/hooks/useGetAvailableTime';
import { useSchedule } from '@redux/hooks/useSchedule';
import HomeFeedNew from './HomeFeedNew';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';
import useGetMyPickupGames from '@redux/hooks/useGetMyPickupGames';
import { useNetInfo } from '@react-native-community/netinfo';
import { useDispatch, useSelector } from 'react-redux';
import { CountInt, pickupGameViewType } from '@constants/common';
import { usePickupInvites } from '@redux/hooks/usePickupInvites';
import { getHostedGames } from '@redux/reducers/hostedGamesSlice';
import useUpcomingGame from './NewsTab/hooks/useUpcomingGame';
import { BracketBuilderEnum } from '@enums/ENUM';
import { getUnreadNotification } from '@screens/Notifications/reducers/getUnreadNotificationSlice';
import { RootState } from '@redux/store';
import { getStatusNameById } from '@utils/commonUtils';
import { GetNotificationListProps } from '@apis/Types';
import { AppDispatch } from '@redux/store';

const HomeFeed = () => {
  const { getStatus } = useUserStatus();
  const { getData } = useGetAvailableTime();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { getUserDetailAPI } = useGetUserDetails();
  const { clearScheduleData } = useSchedule();
  const isFocused = useIsFocused();
  const isGuestLogin = isGuestUser();
  const netInfo = useNetInfo();
  const isGuestTokenLogin = isGuestTokenUser();
  const [userStatus, setUserStatus] = useState<string | null>('');
  const { fetchMyGames, myPickupGames, stopMainLoading, loading } =
    useGetMyPickupGames(false);
  const dispatch: AppDispatch = useDispatch();
  const upcomingPickupParams = {
    page: CountInt.count1,
    limit: CountInt.count10,
    view: pickupGameViewType.upcomingGames,
  };
  const { fetchPickupInvitations } = usePickupInvites();
  const { getPickupUpcomingGameData } = useUpcomingGame();
  const status = useSelector(
    (state: RootState) =>
      state?.reducer?.userStatus?.status?.status || CountInt.count0,
  );

  useEffect(() => {
    clearScheduleData();
    if (!isGuestLogin) {
      getStatus();
      getData(); // get availability
    }
  }, []);

  useEffect(() => {
    if (!isGuestLogin) {
      getUserDetailAPI();
    }
  }, [isFocused]);

  useEffect(() => {
    const fetchInitialData = () => {
      dispatch(getHostedGames());
      getStatus();
      getData();
      getPickupUpcomingGameData(upcomingPickupParams);
      const shouldShowLoader = !myPickupGames; // If myPickupGames is already fetched, do not show loader
      fetchMyGames(
        CountInt.count1,
        BracketBuilderEnum.ACTIVE,
        shouldShowLoader,
      );
      fetchPickupInvitations(CountInt.count1, CountInt.count10);
      getUserDetailAPI();
      const params: GetNotificationListProps = {
        limit: CountInt.count100,
        page: CountInt.count1,
        is_saved: false,
        status: 'unread',
      };
      dispatch(getUnreadNotification(params));
    };

    clearScheduleData();
    if (netInfo?.isConnected && isGuestTokenLogin && isFocused) {
      const shouldShowLoader = !myPickupGames; // If myPickupGames is already fetched, do not show loader
      fetchMyGames(
        CountInt.count1,
        BracketBuilderEnum.ACTIVE,
        shouldShowLoader,
      );
      fetchPickupInvitations(CountInt.count1, CountInt.count10);
    } else if (netInfo?.isConnected && !isGuestLogin && isFocused) {
      fetchInitialData();
    } else {
      stopMainLoading();
    }
  }, [isFocused, netInfo?.isConnected]);

  useEffect(() => {
    setUserStatus(getStatusNameById(status));
  }, [status]);

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <HomeFeedNew userStatus={userStatus} loading={loading} />
      </View>
    </CommonSafeAreaView>
  );
};

export default HomeFeed;
