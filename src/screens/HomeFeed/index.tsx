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

  const { themeMode, setThemeMode, theme } = useTheme();

  const styles = createStyles(theme);

  const { getUserDetailAPI } = useGetUserDetails();
  const { clearScheduleData } = useSchedule();

  const role = useUserRole();
  const isFocused = useIsFocused();
  const isGuestLogin = isGuestUser();
  const userProps = useUserTrackingProps();
  const { fetchZones } = useGetZones();

  useEffect(() => {
    clearScheduleData();
    if (!isGuestLogin) {
      getStatus();
      getData(); // get availability
      fetchZones();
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


  const tabItemPress = (itemName: string) => {
    setTab(itemName);
    amplitudeTrackEvent(`${itemName} clicked`, userProps, {
      screenName: HOME_FEED,
    });
  };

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

  const renderHomeFeedTabs = () => {
    switch (tabName) {
      case 'Labels.homeFeed.Nearby':
        return <NearbyTab isRefreshing={isRefreshing} />;
      case 'Labels.homeFeed.News':
        return <NewsTab isRefreshing={isRefreshing} />;
      case 'Labels.homeFeed.Deals':
        return <DealsTab isRefreshing={isRefreshing} />;
      default:
        return null;
    }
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

  const shouldContentScroll = () => {
    return true;
  };

  const onRefresh = async () => {
    if (shouldContentScroll()) {
      setIsRefreshing(true);
      setTimeout(() => {
        setIsRefreshing(false);
      }, 1000);
    }
  };

  const RenderUI = () => {
    switch (true) {
      case showGuestModal:
        return <SignUpModal handleClose={() => setShowGuestModal(false)} />;
      default:
        // return (  // Uncomment this line to use the new HomeFeedNew component
        //   <HomeFeedNew />
        // )
        return (
          <View>
            <TopBar
              title={!isGuestLogin ? userStatus : 'Labels.homeFeed.Guest_User'}
              bellIconPress={_handleBellPress}
              availabilityText={userStatus}
              navigateToMyAccount={navigateMyAccount}
              imageUrl={userData?.profile_image}
              handleChatPress={_handleChatPress}
            />
            <ScrollView
              style={globalStyles.flexGrow}
              contentContainerStyle={styles.scrollContainerStyle}
              showsVerticalScrollIndicator={false}
              stickyHeaderIndices={[0]}
              refreshControl={
                shouldContentScroll() ? (
                  <RefreshControl
                    refreshing={isRefreshing}
                    onRefresh={onRefresh}
                    tintColor={Color.white}
                    colors={[Color.white]}
                  />
                ) : null
              }>
              <View style={styles.headerStyle}>
                <HomeHeader
                  selectedTitle={tabName}
                  tabSelectedItem={tabItemPress}
                  tabHeaders={[
                    'Labels.homeFeed.News',
                    'Labels.homeFeed.Nearby',
                    'Labels.homeFeed.Deals',
                  ]}
                />
              </View>
              {renderHomeFeedTabs()}
            </ScrollView>
          </View>
        );
    }
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>{RenderUI()}</View>
    </CommonSafeAreaView>
  );
};

export default HomeFeed;
