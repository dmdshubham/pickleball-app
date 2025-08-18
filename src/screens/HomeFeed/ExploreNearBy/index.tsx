import React, { useEffect, useState } from 'react';
import { StatusBar, View } from 'react-native';
import NearbyTab from '../NearbyTab';
import { createStyles } from './styles';
import SignUpModal from '@components/SignUpModal';
import { isGuestUser } from '@utils/authRoles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useUserStatus } from '@redux/hooks/useUserStatus';
import { useGetAvailableTime } from '@screens/ProfileAvailability/hooks/useGetAvailableTime';
import { useSchedule } from '@redux/hooks/useSchedule';
import { useTheme } from '@styles/theme/ThemeProvider';

const ExploreNearBy = () => {
  const [showGuestModal, setShowGuestModal] = useState<boolean>(false);
  const { getStatus } = useUserStatus();
  const { getData } = useGetAvailableTime();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { clearScheduleData } = useSchedule();
  const isGuestLogin = isGuestUser();

  useEffect(() => {
    clearScheduleData();
    if (!isGuestLogin) {
      getStatus();
      getData(); // get availability
    }
  }, []);


  return (
    <CommonSafeAreaView>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
      <View style={styles.container}>
        {showGuestModal ? (
          <SignUpModal handleClose={() => setShowGuestModal(false)} />
        ) : (
          <NearbyTab />
        )}
      </View>
    </CommonSafeAreaView>
  );
};

export default ExploreNearBy;
