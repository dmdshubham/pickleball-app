import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { createStyles } from './styles';
import TopBar from '@components/TopBar';
import { navigate, reset } from '@utils/navUtils';
import { useDispatch, useSelector } from 'react-redux';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { RootState } from '@redux/store';
import {
  getUserRole,
  isGuestTokenUser,
  isGuestUser,
  useUserRole,
} from '@utils/authRoles';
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
import Chips, { CardItem } from '@components/Chips';
import { homeFeedTabs } from '../../data/DummyDataList';
import FreeGameView from './UpcomingGames/CreateNewGameView';
import AdvertiseView from './AdvertiseView';
import { useTheme } from '@styles/theme/ThemeProvider';
import GamePendingInvites from './GamePendingInvites';
import GameList from './UpcomingGames';
import MyHostedGames from './MyHostedGames';
import NewsTab from './NewsTab';
import DealsTab from './DealsTab';
import {
  CountInt,
  HomeAdZoneId,
  NewsAdZoneId,
  pickupGameViewType,
  Timeout,
} from '@constants/common';
import Header from '@components/Header';
import { createStyles as createStylesEvent } from '@screens/EventsTourney/styles';
import useUpcomingGame from './NewsTab/hooks/useUpcomingGame';
import * as screens from '@constants/screens';
import { Labels } from '@constants/labels';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import EventsTourney from '@screens/EventsTourney';
import useGetMyPickupGames from '@redux/hooks/useGetMyPickupGames';
import { usePickupInvites } from '@redux/hooks/usePickupInvites';
import AdView from '@components/AdView';
import { getHostedGames } from '@redux/reducers/hostedGamesSlice';
import { useNetInfo } from '@react-native-community/netinfo';
import { ShowGlobalSignUpModal } from '@utils/SignupPopupProvider';
import { getNotification } from '@screens/Notifications/reducers/getNotificationSlice';
import { unAuthUser } from '@redux/reducers/authRoles';
import { getUnreadNotification } from '@screens/Notifications/reducers/getUnreadNotificationSlice';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';

const HomeFeedNew = () => {
  const [userStatus, setUserStatus] = useState<string>('');
  const [selectedTab, setSelectedTab] = useState<string | number>(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const status = useSelector(
    (state: RootState) => state?.reducer?.userStatus?.status?.status || 0,
  );
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const { unreadNotificationData } = useSelector(
    (state: RootState) => state.reducer.getUnreadNotificationSlice,
  );

  const { theme } = useTheme();
  const styles = createStyles(theme);
  const EventTourneyStyles = createStylesEvent(theme);

  const { getStatus } = useUserStatus();
  const { getData } = useGetAvailableTime();
  const { getUserDetailAPI } = useGetUserDetails();
  const { clearScheduleData } = useSchedule();
  const { getPickupUpcomingGameData } = useUpcomingGame();
  const isFocused = useIsFocused();
  const isGuestLogin = isGuestUser();
  const isGuestTokenLogin = isGuestTokenUser();
  const role = useUserRole();
  const userProps = useUserTrackingProps();
  const { fetchMyGames, myPickupGames, loading, stopMainLoading } =
    useGetMyPickupGames(false);
  const { fetchPickupInvitations, invitedList } = usePickupInvites();
  const netInfo = useNetInfo();

  const upcomingPickupParams = {
    page: CountInt.count1,
    limit: CountInt.count10,
    view: pickupGameViewType.upcomingGames,
  };

  const dispatch = useDispatch();
  const { hostedGamesData } = useSelector(
    (state: RootState) => state?.reducer?.hostedGamesSlice,
  );

  const { customerInfo } = useRevenueCatHook();
  const activeSubscriptions = customerInfo?.activeSubscriptions || [];
  const isSubscribed = activeSubscriptions.length > 0;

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

      const params = {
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
      const timeoutId = setTimeout(fetchInitialData, Timeout.timeout1Sec);
      return () => clearTimeout(timeoutId);
    } else {
      stopMainLoading();
    }
  }, [isFocused, netInfo?.isConnected]);

  useEffect(() => {
    setUserStatus(getStatusNameById(status));
  }, [status]);

  const navigateMyAccount = () => {
    if (checkSetStatus()) {
      reset(screen.LOGIN_WELCOME);
      dispatch(unAuthUser());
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
      ShowGlobalSignUpModal();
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
      ShowGlobalSignUpModal();
    } else {
      navigate(screen.MESSAGE_FEED);
    }
  };

  const handleClick = (item: CardItem) => {
    switch (item.label) {
      case HomeFeedTabs.MY_GAMES:
        navigate(screens.BRACKET_PICKUP_PICKLEBALL, {
          screen: screens.MY_GAMES, // target inside ExploreStack
        });
        break;

      case HomeFeedTabs.MY_INVITES:
        navigate(screens.BRACKET_PICKUP_PICKLEBALL, {
          screen: screens.MY_GAMES,
          params: { showTab: BracketBuilderEnum.INVITES }, // target inside ExploreStack
        });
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

      case HomeFeedTabs.ALL_GAMES:
        navigate(screens.GAME_FEED, {
          screen: screens.EXPLORE_FEED,
          params: {
            tabName: Labels.exploreScreen.Games,
          },
        });
        break;

      default:
        setSelectedTab(item.label);
        break;
    }

    amplitudeTrackEvent(`${item.label} clicked`, userProps, {
      screenName: screen.HOME_FEED,
    });
  };

  const onRefresh = async () => {
    setIsRefreshing(true);
    getPickupUpcomingGameData(upcomingPickupParams);
    dispatch(getHostedGames());
    fetchPickupInvitations(CountInt.count1, CountInt.count10);
    setTimeout(() => {
      setIsRefreshing(false);
    }, Timeout.timeout1Sec);
  };

  const HomeTab = ({ isRefreshing }: { isRefreshing: boolean }) => {
    return (
      <View style={styles.homeContainer}>
        <FreeGameView />
        <GameList />
        <MyHostedGames hostedGamesData={hostedGamesData} loading={loading} />
        {!loading ? (
          <AdView
            imageStyle={globalStyles.homeBannerAd}
            zoneId={HomeAdZoneId}
          />
        ) : null}
        {!isSubscribed ? <AdvertiseView /> : null}
        <GamePendingInvites invitedList={invitedList} />
        <AdView zoneId={NewsAdZoneId} imageStyle={globalStyles.newsStripAd} />
        <View style={globalStyles.listBottomLargeView} />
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
    return (
      <View>
        {selectedTab === HomeFeedTabs.DEALS ||
        selectedTab === HomeFeedTabs.NEWS ||
        selectedTab === HomeFeedTabs.EVENTS ? null : (
          <TopBar
            title={!isGuestLogin ? userStatus : 'Labels.homeFeed.Guest_User'}
            bellIconPress={_handleBellPress}
            availabilityText={userStatus}
            navigateToMyAccount={navigateMyAccount}
            imageUrl={userData?.profile_image}
            handleChatPress={_handleChatPress}
            unReadNotification={
              unreadNotificationData?.results?.up_notifications.length
            }
          />
        )}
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
        <ScrollView
          style={globalStyles.flexGrow}
          showsVerticalScrollIndicator={false}
          // stickyHeaderIndices={[0]} // TODO: will enable if required
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={theme.colors.loaderColor}
              colors={[theme.colors.loaderColor]}
            />
          }>
          {renderHomeFeedTabs()}
        </ScrollView>
      </View>
    );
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
