import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import NearbyTab from '../NearbyTab';
import { createStyles } from './styles';
import TopBar from '@components/TopBar';
import { navigate } from '@utils/navUtils';
import { useSelector } from 'react-redux';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { RootState } from '@redux/store';
import SignUpModal from '@components/SignUpModal';
import { getUserRole, isGuestUser, useUserRole } from '@utils/authRoles';
import { AuthRoles } from '@enums/ENUM';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useUserStatus } from '@redux/hooks/useUserStatus';
import { useGetAvailableTime } from '@screens/ProfileAvailability/hooks/useGetAvailableTime';
import { useIsFocused } from '@react-navigation/native';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import * as screen from '@constants/screens';
import { getStatusNameById } from '@utils/commonUtils';
import { useSchedule } from '@redux/hooks/useSchedule';
import { useTheme } from '@styles/theme/ThemeProvider';

const ExploreNearBy = () => {
  const [showGuestModal, setShowGuestModal] = useState<boolean>(false);
  const status = useSelector(
    (state: RootState) => state?.reducer?.userStatus?.status?.status || 0,
  );
  const { getStatus } = useUserStatus();
  const [userStatus, setUserStatus] = useState<string>('');
  const { getData } = useGetAvailableTime();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { getUserDetailAPI } = useGetUserDetails();
  const { clearScheduleData } = useSchedule();
  const role = useUserRole();
  const isFocused = useIsFocused();
  const isGuestLogin = isGuestUser();
  const userProps = useUserTrackingProps();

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
    setUserStatus(getStatusNameById(status));
  }, [status]);

  const navigateMyAccount = () => {
    if (checkSetStatus()) {
      setShowGuestModal(true);
    } else {
      navigate(screen.USER_PROFILE_NAVIGATOR, {
        screen: screen.USER_PROFILE,
        params: {
          userId: userData?.uuid,
          userStatus,
        },
      });
    }
    amplitudeTrackEvent(amplitudeEvents.USER_PROFILE, userProps, {
      screenName: screen.USER_PROFILE,
    });
  };

  const checkSetStatus = () => {
    return getUserRole(role) === AuthRoles.LOGGEDIN_USER ? false : true;
  };

  const _handleBellPress = () => {
    if (checkSetStatus()) {
      setShowGuestModal(true);
    } else {
      navigate(screen.NOTIFICATIONS);
      amplitudeTrackEvent(amplitudeEvents.NOTIFICATIONS_CLICK, userProps, {
        screenName: screen.NOTIFICATIONS,
        status: status,
      });
    }
  };

  const _handleChatPress = () => {
    if (checkSetStatus()) {
      setShowGuestModal(true);
    } else {
      navigate(screen.MESSAGE_FEED);
    }
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        {showGuestModal ? (
          <SignUpModal handleClose={() => setShowGuestModal(false)} />
        ) : (
          <>
            <TopBar
              title={!isGuestLogin ? userStatus : 'Labels.homeFeed.Guest_User'}
              bellIconPress={_handleBellPress}
              availabilityText={userStatus}
              navigateToMyAccount={navigateMyAccount}
              imageUrl={userData?.profile_image}
              handleChatPress={_handleChatPress}
            />
            <NearbyTab />
          </>
        )}
      </View>
    </CommonSafeAreaView>
  );
};

export default ExploreNearBy;
