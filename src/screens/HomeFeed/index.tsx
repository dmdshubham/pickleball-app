import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import NearbyTab from './NearbyTab';
import { createStyles } from './styles';
import NewsTab from './NewsTab';
import DealsTab from './DealsTab';
import TopBar from '@components/TopBar';
import { HOME_FEED } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { useSelector } from 'react-redux';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { RootState } from '@redux/store';
import { Color } from '@constants/common';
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
import globalStyles from '@styles/globalStyles';
import HomeHeader from '@components/HomeHeader';
import { getStatusNameById } from '@utils/commonUtils';
import { useSchedule } from '@redux/hooks/useSchedule';
import { useGetZones } from '@redux/hooks/useGetZones';
import HomeFeedNew from './HomeFeedNew';
import { useTheme } from '@styles/theme/ThemeProvider';

const HomeFeed = () => {
  const [tabName, setTab] = useState('Labels.homeFeed.Nearby');
  const [showGuestModal, setShowGuestModal] = useState<boolean>(false);
  const status = useSelector(
    (state: RootState) => state?.reducer?.userStatus?.status?.status || 0,
  );
  const { getStatus } = useUserStatus();
  const [userStatus, setUserStatus] = useState<string>('');
  const { getData } = useGetAvailableTime();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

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

  useEffect(() => {
    setUserStatus(getStatusNameById(status));
  }, [status]);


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
