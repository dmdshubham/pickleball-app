import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { createStyles } from './styles';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import SignUpModal from '@components/SignUpModal';
import { isGuestUser } from '@utils/authRoles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useUserStatus } from '@redux/hooks/useUserStatus';
import { useGetAvailableTime } from '@screens/ProfileAvailability/hooks/useGetAvailableTime';
import { useIsFocused } from '@react-navigation/native';
import { useSchedule } from '@redux/hooks/useSchedule';
import HomeFeedNew from './HomeFeedNew';
import { useTheme } from '@styles/theme/ThemeProvider';

const HomeFeed = () => {
  const [showGuestModal, setShowGuestModal] = useState<boolean>(false);
  const { getStatus } = useUserStatus();
  const { getData } = useGetAvailableTime();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { getUserDetailAPI } = useGetUserDetails();
  const { clearScheduleData } = useSchedule();
  const isFocused = useIsFocused();
  const isGuestLogin = isGuestUser();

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

  const RenderUI = () => {
    switch (true) {
      case showGuestModal:
        return <SignUpModal handleClose={() => setShowGuestModal(false)} />;
      default:
        return (
          <HomeFeedNew />
        )
    }
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>{RenderUI()}</View>
    </CommonSafeAreaView>
  );
};

export default HomeFeed;
