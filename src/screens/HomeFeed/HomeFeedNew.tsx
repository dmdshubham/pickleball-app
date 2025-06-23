import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { createStyles } from './styles';
import TopBar from '@components/TopBar';
import { HOME_FEED } from '@constants/screens';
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
import globalStyles from '@styles/globalStyles';
import { getStatusNameById } from '@utils/commonUtils';
import { useSchedule } from '@redux/hooks/useSchedule';
import { useGetZones } from '@redux/hooks/useGetZones';
import Chips from '@components/Chips';
import { homeFeedTabs } from '../../data/DummyDataList';
import FreeGameView from './UpcomingGames/CreateNewGameView';
import HomeAdBanner from './HomeAdBanner';
import AdvertiseView from './AdvertiseView';
import TitleWithShowAll from './NearbyTab/components/TitleWithShowAll';
import { useTheme } from '@styles/theme/ThemeProvider';
import GamePendingInvites from './GamePendingInvites';
import GameList from './UpcomingGames';
import MyHostedGames from './MyHostedGames';

const HomeFeedNew = () => {
  const [tabName, setTab] = useState('Labels.homeFeed.Nearby');
  const [showGuestModal, setShowGuestModal] = useState<boolean>(false);
  const status = useSelector(
    (state: RootState) => state?.reducer?.userStatus?.status?.status || 0,
  );
  const { getStatus } = useUserStatus();
  const [userStatus, setUserStatus] = useState<string>('');
  const { getData } = useGetAvailableTime();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeTabIndex, setActiveTabIndex] = useState(0);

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

  const onTabChanges = () => {
    setActiveTabIndex(1);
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
              // stickyHeaderIndices={[0]} // TODO: will enable if required
            >
              <View style={styles.headerStyle}>
                <Chips
                  data={homeFeedTabs}
                  handleClick={onTabChanges}
                  activeTab={activeTabIndex}
                />
              </View>
              <View style={styles.homeContainer}>
                <FreeGameView />
                <TitleWithShowAll title={'Labels.homeFeed.ThreeDaySchedule'} />
                <GameList />
                <TitleWithShowAll title={'Labels.homeFeed.MyHostedGames'} />
                <MyHostedGames />
                <HomeAdBanner />
                <AdvertiseView />
                <TitleWithShowAll title={'Labels.homeFeed.MyPendingInvites'} />
                <GamePendingInvites />
                <View style={styles.bottomView} />
              </View>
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

export default HomeFeedNew;
