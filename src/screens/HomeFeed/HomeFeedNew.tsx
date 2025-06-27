import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { createStyles } from './styles';
import TopBar from '@components/TopBar';
import { navigate } from '@utils/navUtils';
import { useSelector } from 'react-redux';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { RootState } from '@redux/store';
import SignUpModal from '@components/SignUpModal';
import { getUserRole, isGuestUser, useUserRole } from '@utils/authRoles';
import { AuthRoles, BracketBuilderEnum, HomeFeedTabs } from '@enums/ENUM';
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
import Chips, { CardItem } from '@components/Chips';
import { homeFeedTabs } from '../../data/DummyDataList';
import FreeGameView from './UpcomingGames/CreateNewGameView';
import HomeAdBanner from './HomeAdBanner';
import AdvertiseView from './AdvertiseView';
import TitleWithShowAll from './NearbyTab/components/TitleWithShowAll';
import { useTheme } from '@styles/theme/ThemeProvider';
import GamePendingInvites from './GamePendingInvites';
import GameList from './UpcomingGames';
import MyHostedGames from './MyHostedGames';
import NewsTab from './NewsTab';
import DealsTab from './DealsTab';
import { CountInt, pickupGameViewType, Timeout } from '@constants/common';
import Header from '@components/Header';
import { createStyles as createStylesEvent } from '@screens/EventsTourney/styles';
import useUpcomingGame from './NewsTab/hooks/useUpcomingGame';
import * as screens from '@constants/screens';
import { Labels } from '@constants/labels';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import EventsTourney from '@screens/EventsTourney';

const HomeFeedNew = () => {
  const [showGuestModal, setShowGuestModal] = useState<boolean>(false);
  const [userStatus, setUserStatus] = useState<string>('');
  const [selectedTab, setSelectedTab] = useState<string | number>(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const status = useSelector(
    (state: RootState) => state?.reducer?.userStatus?.status?.status || 0,
  );
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const { theme } = useTheme();
  const styles = createStyles(theme);
  const EventTourneyStyles = createStylesEvent(theme);

  const { getStatus } = useUserStatus();
  const { getData } = useGetAvailableTime();
  const { getUserDetailAPI } = useGetUserDetails();
  const { clearScheduleData } = useSchedule();
  const { getPickupUpcomingGameData, loading } = useUpcomingGame();
  const { fetchZones } = useGetZones();
  const isFocused = useIsFocused();
  const isGuestLogin = isGuestUser();
  const role = useUserRole();
  const userProps = useUserTrackingProps();

  useEffect(() => {
    const loadData = async () => {
      try {
        clearScheduleData();
        const pickupParams = {
          page: CountInt.count1,
          limit: CountInt.count10,
          view: pickupGameViewType.upcomingGames,
        };

        if (!isGuestLogin) {
          await getStatus();
          await getData();
          await fetchZones();
          await getPickupUpcomingGameData(pickupParams);
        }
      } catch (error) {
        sentryCaptureException(error, sentryEvents.HOMEFEED_LOAD_DATA);
      }
    };

    loadData();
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

  const checkSetStatus = () => getUserRole(role) !== AuthRoles.LOGGEDIN_USER;

  const _handleBellPress = () => {
    if (checkSetStatus()) {
      setShowGuestModal(true);
    } else {
      navigate(screen.NOTIFICATIONS);
      amplitudeTrackEvent(amplitudeEvents.NOTIFICATIONS_CLICK, userProps, {
        screenName: screen.NOTIFICATIONS,
        status,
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

  const handleClick = (item: CardItem) => {
    switch (item.label) {
      case HomeFeedTabs.MY_GAMES:
        navigate(screens.MY_GAMES);
        break;

      case HomeFeedTabs.MY_INVITES:
        navigate(screens.MY_GAMES, { showTab: BracketBuilderEnum.INVITES });
        break;

      case HomeFeedTabs.MY_SCHEDULE:
        navigate(screen.SCHEDULE);
        break;

      case HomeFeedTabs.ALL_COURTS_CLUBS:
        navigate(screens.GAME_FEED);
        setTimeout(() => {
          navigate(screens.EXPLORE_FEED, {
            tabName: Labels.exploreScreen.CourtAndClub,
          });
        }, Timeout.timeout0);
        break;

      case HomeFeedTabs.LOOKING_TO_PLAY:
        navigate(screens.GAME_FEED);
        setTimeout(() => {
          navigate(screens.EXPLORE_FEED, {
            tabName: Labels.exploreScreen.LookingToPlay,
          });
        }, Timeout.timeout0);
        break;

      case HomeFeedTabs.FIND_FRIENDS:
        navigate(screens.GAME_FEED);
        setTimeout(() => {
          navigate(screens.EXPLORE_FEED, {
            tabName: Labels.exploreScreen.FindNewFriends,
          });
        }, Timeout.timeout0);
        break;

      default:
        setSelectedTab(item.label);
        break;
    }

    amplitudeTrackEvent(`${item.label} clicked`, userProps, {
      screenName: screen.HOME_FEED,
    });
  };

  const shouldContentScroll = () => {
    return true;
  };

  const onRefresh = async () => {
    if (shouldContentScroll()) {
      setIsRefreshing(true);
      setTimeout(() => {
        setIsRefreshing(false);
      }, Timeout.timeout1Sec);
    }
  };

  const onShowAllPress = (title: string) => {
    switch (title) {
      case 'Labels.homeFeed.MyPendingInvites':
        navigate(screen.MY_GAMES, { showTab: BracketBuilderEnum.INVITES });
        break;
      case 'Labels.homeFeed.MyHostedGames':
        navigate(screen.MY_GAMES); // TODO: This may change if Jason asked for it.
        break;
      case 'Labels.homeFeed.ThreeDaySchedule':
        navigate(screen.MY_GAMES);
        break;
      default:
        break;
    }
  };

  const HomeTab = ({ isRefreshing }: { isRefreshing: boolean }) => {
    return (
      <View style={styles.homeContainer}>
        <FreeGameView />
        <TitleWithShowAll
          title={'Labels.homeFeed.ThreeDaySchedule'}
          onShowAllPress={() => onShowAllPress('Labels.homeFeed.MyHostedGames')}
        />
        <GameList />
        <TitleWithShowAll
          title={'Labels.homeFeed.MyHostedGames'}
          onShowAllPress={() => onShowAllPress('Labels.homeFeed.MyHostedGames')}
        />
        <MyHostedGames />
        <HomeAdBanner />
        <AdvertiseView />
        <TitleWithShowAll
          title={'Labels.homeFeed.MyPendingInvites'}
          onShowAllPress={() =>
            onShowAllPress('Labels.homeFeed.MyPendingInvites')
          }
        />
        <GamePendingInvites />
        <View style={styles.bottomView} />
      </View>
    );
  };

  const renderHomeFeedTabs = () => {
    switch (selectedTab) {
      case HomeFeedTabs.NEWS:
        return <NewsTab isRefreshing={isRefreshing} />;
      case HomeFeedTabs.DEALS:
        return <DealsTab isRefreshing={isRefreshing} />;
      case HomeFeedTabs.EVENTS:
        return (
          <EventsTourney isRefreshing={isRefreshing} isShownHeader={false} />
        );
      default:
        return <HomeTab isRefreshing={isRefreshing} />;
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
              refreshControl={
                shouldContentScroll() ? (
                  <RefreshControl
                    refreshing={isRefreshing}
                    onRefresh={onRefresh}
                    tintColor={theme.colors.loaderColor}
                    colors={[theme.colors.loaderColor]}
                  />
                ) : null
              }>
              {selectedTab === HomeFeedTabs.DEALS ||
              selectedTab === HomeFeedTabs.NEWS ||
              selectedTab === HomeFeedTabs.EVENTS ? (
                <Header
                  goBack={() => setSelectedTab(0)}
                  title={'Buttons.BACK'}
                  titleStyle={EventTourneyStyles.headerTitle}
                  containerStyle={EventTourneyStyles.headerContainer}
                />
              ) : (
                <View style={styles.headerStyle}>
                  <Chips
                    data={homeFeedTabs}
                    handleClick={handleClick}
                    activeTab={selectedTab}
                  />
                </View>
              )}
              {renderHomeFeedTabs()}
            </ScrollView>
          </View>
        );
    }
  };

  return (
    <CommonSafeAreaView>
      {loading ? (
        <View
          style={[
            styles.container,
            { flex: 1, alignItems: 'center', justifyContent: 'center' },
          ]}>
          <ActivityIndicatorComponent
            visible={loading}
            color={theme.colors.primary}
          />
        </View>
      ) : (
        <View style={styles.container}>{RenderUI()}</View>
      )}
    </CommonSafeAreaView>
  );
};

export default HomeFeedNew;
