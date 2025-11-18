import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { createStyles } from './styles';
import TopBar from '@components/TopBar';
import { navigate, reset } from '@utils/navUtils';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import {
  getUserRole,
  isGuestTokenUser,
  isGuestUser,
  useUserRole,
} from '@utils/authRoles';
import { AuthRoles, BracketBuilderEnum, HomeFeedTabs } from '@enums/ENUM';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import * as screen from '@constants/screens';
import globalStyles from '@styles/globalStyles';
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
import { usePickupInvites } from '@redux/hooks/usePickupInvites';
import AdView from '@components/AdView';
import { getHostedGames } from '@redux/reducers/hostedGamesSlice';
import { ShowGlobalSignUpModal } from '@utils/SignupPopupProvider';
import { unAuthUser } from '@redux/reducers/authRoles';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';
import { useFocusEffect } from '@react-navigation/native';
import ConnectWithFriends from './UpcomingGames/ConnectWithFriends';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDeepLinkHandler } from '@redux/hooks/useDeepLinkHandler';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { PADDLE_ONE, PaddleTwo } from '@assets/images';

const HomeFeedNew = ({
  userStatus,
  loading,
}: {
  userStatus: string | null;
  loading: boolean;
}) => {
  const [selectedTab, setSelectedTab] = useState<string | number>(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [dynamicHomeFeedTabs, setDynamicHomeFeedTabs] = useState<CardItem[]>(
    [],
  );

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

  const { getPickupUpcomingGameData } = useUpcomingGame();

  const isGuestLogin = isGuestUser();
  const isGuestTokenLogin = isGuestTokenUser();

  const role = useUserRole();
  const userProps = useUserTrackingProps();
  const { fetchPickupInvitations, invitedList } = usePickupInvites();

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

  const hasUnlimitedAccess =
    userData?.role_permissions?.GAME_MAKER_UNLIMITED_ACCESS;

  const { handleDeepLink } = useDeepLinkHandler();
  const hasCheckedDeepLink = useRef(false);

  useEffect(() => {
    setDynamicHomeFeedTabs(
      homeFeedTabs.map(tab => {
        if (
          tab.label === HomeFeedTabs.MY_INVITES &&
          invitedList?.data?.length &&
          invitedList?.data?.length > 0
        ) {
          return {
            ...tab,
            label: `${tab.label} (${invitedList?.data?.length})`,
          };
        }
        return tab;
      }),
    );
  }, [invitedList]);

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
    switch (item.id) {
      case CountInt.count4:
        navigate(screens.BRACKET_PICKUP_PICKLEBALL, {
          screen: screens.MY_GAMES, // target inside ExploreStack
        });
        break;

      case CountInt.count5:
        navigate(screens.BRACKET_PICKUP_PICKLEBALL, {
          screen: screens.MY_GAMES,
          params: { showTab: BracketBuilderEnum.INVITES }, // target inside ExploreStack
        });
        break;

      case CountInt.count6:
        navigate(screen.SCHEDULE);
        break;

      case CountInt.count8:
        navigate(screens.GAME_FEED);
        setTimeout(() => {
          navigate(screens.EXPLORE_FEED, {
            tabName: Labels.exploreScreen.CourtAndClub,
          });
        }, Timeout.timeout0);
        break;

      case CountInt.count9:
        navigate(screens.GAME_FEED);
        setTimeout(() => {
          navigate(screens.EXPLORE_FEED, {
            tabName: Labels.exploreScreen.LookingToPlay,
          });
        }, Timeout.timeout0);
        break;

      case CountInt.count10:
        navigate(screens.GAME_FEED);
        setTimeout(() => {
          navigate(screens.EXPLORE_FEED, {
            tabName: Labels.exploreScreen.FindNewFriends,
          });
        }, Timeout.timeout0);
        break;

      case CountInt.count7:
        navigate(screens.GAME_FEED, {
          screen: screens.EXPLORE_FEED,
          params: {
            tabName: Labels.exploreScreen.Games,
          },
        });
        break;
      case CountInt.count1:
        navigate(screens.NEWS_TAB);
        break;
      case CountInt.count2:
        navigate(screens.DEALS_TAB);
        break;
      case CountInt.count3:
        navigate(screens.EVENTS_TOURNEY);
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
    if (isGuestLogin && !isGuestTokenLogin) {
      return;
    }
    setIsRefreshing(true);
    getPickupUpcomingGameData(upcomingPickupParams);
    dispatch(getHostedGames());
    fetchPickupInvitations(CountInt.count1, CountInt.count10);
    setTimeout(() => {
      setIsRefreshing(false);
    }, Timeout.timeout1Sec);
  };

  useFocusEffect(
    useCallback(() => {
      if (isGuestLogin && !isGuestTokenLogin) {
        return;
      }
      fetchPickupInvitations(CountInt.count1, CountInt.count10);
    }, []),
  );

// enable this when there is deep link which required to be handled after login

//   useEffect(() => {
//   const checkPendingDeepLink = async () => {
//     if (hasCheckedDeepLink.current) return;
//     hasCheckedDeepLink.current = true;

//     try {
//       const pending = await AsyncStorage.getItem('pendingDeepLink');

//       if (typeof pending === 'string' && pending.trim().length > 0) {
//         await handleDeepLink(pending.trim());
//         await AsyncStorage.removeItem('pendingDeepLink');
//       }
//     } catch (err) {
//       sentryCaptureException(err, 'Error checking pending deep link');
//     }
//   };

//   if (!isGuestLogin) {
//     checkPendingDeepLink();
//   }
// }, [isGuestLogin]);

  const HomeTab = ({ isRefreshing }: { isRefreshing: boolean }) => {
    return (
      <View style={styles.homeContainer}>
        <FreeGameView 
          title={'Labels.common.newGame'} 
          subtitle={'Labels.common.getReadyForMatch'} 
          isMainView 
          icon={PADDLE_ONE} />
        <FreeGameView 
          title={'Labels.common.connectWithFriends'} 
          subtitle={'Labels.common.funWithFriends'} 
          isMainView
          connectWithFriends
          icon={PaddleTwo} 
        />
        <GameList />
        <MyHostedGames hostedGamesData={hostedGamesData} loading={loading} />
        {/** uncomment when it required */}
        {/* {!loading && !isSubscribed && !isGuestLogin && !hasUnlimitedAccess ? (
          <AdView
            imageStyle={globalStyles.homeBannerAd}
            zoneId={HomeAdZoneId}
          />
        ) : null} */}
        {/* {!isSubscribed && !hasUnlimitedAccess && !isGuestLogin ? (
          <AdvertiseView />
        ) : null} */}
        <GamePendingInvites invitedList={invitedList} />
        {/* {!isSubscribed && !hasUnlimitedAccess && !isGuestLogin ? (
          <AdView zoneId={NewsAdZoneId} imageStyle={globalStyles.newsStripAd} />
        ) : null} */}
        <View style={globalStyles.listBottomLargeView} />
      </View>
    );
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <TopBar
          title={!isGuestLogin ? userStatus : 'Labels.homeFeed.Guest_User'}
          bellIconPress={_handleBellPress}
          availabilityText={userStatus}
          navigateToMyAccount={navigateMyAccount}
          imageUrl={userData?.profile_image}
          handleChatPress={_handleChatPress}
          unReadNotification={
            isGuestLogin
              ? '0'
              : unreadNotificationData?.results?.up_notifications.length
          }
        />
        <View style={styles.headerStyle}>
          <Chips
            data={dynamicHomeFeedTabs}
            handleClick={handleClick}
            activeTab={selectedTab}
          />
        </View>
        <ScrollView
          style={[globalStyles.flexGrow, styles.scrollViewStyle]}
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
          <HomeTab isRefreshing={isRefreshing} />
        </ScrollView>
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
        ) : null}
      </View>
    </CommonSafeAreaView>
  );
};

export default HomeFeedNew;
