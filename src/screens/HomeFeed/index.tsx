import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { isGuestUser } from '@utils/authRoles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useUserStatus } from '@redux/hooks/useUserStatus';
import { useGetAvailableTime } from '@screens/ProfileAvailability/hooks/useGetAvailableTime';
import { useSchedule } from '@redux/hooks/useSchedule';
import HomeFeedNew from './HomeFeedNew';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';

const HomeFeed = () => {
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

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <HomeFeedNew />
      </View>
    </CommonSafeAreaView>
  );
};

export default HomeFeed;
