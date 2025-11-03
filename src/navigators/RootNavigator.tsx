import React, { useCallback, useEffect, useRef, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useDispatch, useSelector } from 'react-redux';
import RNPusherPushNotifications from 'react-native-pusher-push-notifications';
import Config from 'react-native-config';
import { useConnection } from '@sendbird/uikit-react-native';
import notifee, { AndroidImportance, EventType } from '@notifee/react-native';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import GuestNavigator from './GuestNavigator';
import NoInternet from '@screens/NoInternet';
import { navigate, navigationRef } from '../utils/navUtils';
import {
  APP,
  AUTH,
  BRACKET_PICKUP_PICKLEBALL,
  GROUP_CHANNEL,
  GUEST,
} from '@constants/screens';
import { AppStateEnum, AuthRoles } from '@enums/ENUM';
import { getUserRole, isGuestUser } from '@utils/authRoles';
import { AppDispatch, RootState } from '@redux/store';
import {
  sentryCaptureException,
  sentrySetUser,
} from '@analytics/sentryAnalytics';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import useAppState from '@hooks/useAppState';
import { subscribeToInterest } from '@utils/pushNotificationUtils';
import {
  displayLocalNotification,
  handleNavigationFromData,
} from '@utils/notificationHandler';
import { CountInt, NotificationEvents } from '@constants/common';
import useNotifeeEvents from '@hooks/useNotifeeForegroundHandler';
import { isAndroid, isiOS } from '@constants/platform';
import { Alert, AppState } from 'react-native';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import { getDeviceFingerprint } from '@utils/deepLinking';
import { v4 as uuidv4 } from 'uuid';
import { guestUser } from '@redux/reducers/authRoles';
import { GAME_DETAILS } from '@constants/screens';
import { BracketBuilderEnum, Status } from '@enums/ENUM';
import { setPickupGameDetailData } from '@redux/reducers/getPickupGameDetailsSlice';
import { Timeout } from '@constants/common';
import InviteGameLinkModal from '@components/InviteGameLinkModal';
import GameInviteGuest from '@screens/BracketBuilder/GameInviteGuest';
import {
  joinPickupGame,
  setShowInviteAcceptModal,
  setShowGuestInviteModal,
  setInvitedGameInfo,
} from '@redux/reducers/bracketsSlice';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { isObject } from 'lodash';
import { getUnreadNotification } from '@screens/Notifications/reducers/getUnreadNotificationSlice';
import { getToken } from '@utils/storageUtils';
import useDeferredDeepLink from '@redux/hooks/useDeferredDeepLink';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDeepLinkHandler } from '@redux/hooks/useDeepLinkHandler';

const RootStack = createStackNavigator();

const RootNavigator = () => {
  const [user, setUser] = useState(null);
  const state = useSelector((state: RootState) => state);
  const { role } = state.reducer.authRoles;
  const { userData } = state?.reducer?.getUserDetails;
  const { connect } = useConnection();
  // TODO: connect to sendbird User and fetch the data from API
  const userProps = useUserTrackingProps();
  const appState = useAppState();
  const wasHandledInBackground = useRef(false); // Shared ref
  const { deepLinkData, fetchDeferredDeepLink } = useDeferredDeepLink();
  const [badgeCount, setBadgeCount] = useState<number>(0);
    const { handleDeepLink } = useDeepLinkHandler();
  

  const dispatch = useDispatch<AppDispatch>();
  const {
    showInviteAcceptModal,
    showGuestInviteModal,
    inviteGameLinkInfo,
    inviteLinkIndicator,
  } = useSelector((state: RootState) => state.reducer.bracketGame);
  const [showAcceptLoading, setShowAcceptLoading] = useState<boolean>(false);
  const { unreadNotificationData } = useSelector(
    (state: RootState) => state.reducer.getUnreadNotificationSlice,
  );
  const isGuestLogin = isGuestUser();

  // Background events (tap/dismiss)
  notifee.onBackgroundEvent(async ({ type, detail }) => {
    if (type === EventType.PRESS && detail.notification?.data) {
      handleNavigationFromData(detail.notification.data);
    }
  });

  useEffect(() => {
    if (isiOS) {
      PushNotificationIOS.getInitialNotification().then(onNotificationIOS);
      PushNotificationIOS.addEventListener(
        'localNotification',
        onNotificationIOS,
      );
      return () => {
        PushNotificationIOS.removeEventListener('localNotification');
      };
    }
  }, []);

  const onNotificationIOS = notification => {
    const data = notification?.getData();
    if (
      data &&
      data.userInteraction === CountInt.count1 &&
      isObject(data?.data?.pusher)
    ) {
      handleNavigationFromData(data?.data);
    }
    if (
      data &&
      data.userInteraction === CountInt.count1 &&
      Boolean(data.sendbird)
    ) {
      handleNotificationIosTap(data.sendbird.channel.channel_url);
    }
  };

  const handleNotificationIosTap = channelUrl => {
    if (channelUrl) {
      navigate(GROUP_CHANNEL, { channelUrl: channelUrl });
    }
  };

  // Handle deferred deep link
  // For iOS, it will use the device fingerprint to identify the user.
  // For Android, it will use the referrer to get the linking token.
  // Once the destination URL is fetched, it will navigate to the appropriate screen.
  // If no deep link is found, it will do nothing.
  const handleDeferredDeepLink = async () => {
    try {
      let identifier = null;
      let endpoint = null;
      const linkingToken = uuidv4();
      const fingerprint = await getDeviceFingerprint();

      if (isiOS) {
        identifier = fingerprint;
        endpoint = `v1/deep-link/fingerprint/${fingerprint}`;
      } else if (isAndroid) {
          identifier = fingerprint;
          endpoint = `v1/deep-link/token/${fingerprint}`;
        
      }

      if (identifier && endpoint) {
        try {
          const response = await fetchDeferredDeepLink(endpoint);
          if (!response) {
            return;
          }
          const payloadString = response?.payload;
          if (!payloadString) {
            return;
          }
          let payload;
          try {
            payload = JSON.parse(payloadString);
          } catch (jsonError) {
            sentryCaptureException(
              jsonError,
              'Invalid JSON in deepLinkData.payload',
            );
            return;
          }

          const destinationURL = payload?.destinationURL;
          const fullDeepLink = `https://pbgm.io/?destination_url=${destinationURL}`;
          await handleDeepLink(fullDeepLink.trim())
          // the deep links which required login will be handled
          // if (destinationURL) {
          //   await AsyncStorage.setItem('pendingDeepLink', fullDeepLink);
          // }
        } catch (err) {
          sentryCaptureException(err, 'Error checking pending deep link');
        }
      }
    } catch (error) {
      console.error('Error handling deferred deep link:', error);
      // Handle error or do nothing if no deep link is found
    }
  };

  useEffect(() => {
    handleDeferredDeepLink();
    if (!role) {
      dispatch(guestUser()); // Default Guest user flow.
    }
  }, []);

  useEffect(() => {
    const connectSendbird = () => {
      connect(`${userData?.uuid}`, {
        nickname: `${userData?.first_name} ${userData?.last_name}`,
      })
        .then(user => {
          setUser(user);
        })
        .catch(_err => {
          console.log('Error::', _err);
        });
    };
    connectSendbird();
  }, [userData?.uuid, userData?.first_name, userData?.last_name]);

  useEffect(() => {
    sentrySetUser(userData);
  }, [userData]);

  useEffect(() => {
    createNotificationChannel();
    getNotificationCount();
  }, []);

  const getNotificationCount = async () => {
    const token = await getToken();
    if (token) {
      const params = {
        limit: CountInt.count100,
        page: CountInt.count1,
        is_saved: false,
        status: 'unread',
      };
      await dispatch(getUnreadNotification(params));
    }
  };
  useNotifeeEvents();
  useEffect(() => {
    if (!userData?.uuid) {
      return;
    }
    RNPusherPushNotifications.setInstanceId(Config.BEAM_INSTANCE_ID);
    RNPusherPushNotifications.on(NotificationEvents.REGISTERED, () => {
      subscribeToInterest(userData.uuid);
    });
    RNPusherPushNotifications.on(
      NotificationEvents.NOTIFICATION,
      notification => {
        const data = isiOS ? notification?.userInfo?.data : notification?.data;
        if (!data) {
          return;
        }

        if (isiOS) {
          switch (notification.appState) {
            case 'inactive':
            case 'background':
              // App is in background or inactive and notification is received.
              handleNavigationFromData(data);
              break;
            case 'active':
              // App is foreground and notification is received. Show a alert or something.
              displayLocalNotification(notification, data, badgeCount);
              getNotificationCount();
              break;
            default:
              break;
          }
        } else {
          if (appState === AppStateEnum.BACKGROUND) {
            return;
          } else if (
            AppState.currentState === 'active' &&
            !notification?.data['android.intent.extra.REFERRER'] &&
            wasHandledInBackground.current !== data.id
          ) {
            wasHandledInBackground.current = data.id;
            displayLocalNotification(notification, data, badgeCount);
            getNotificationCount();
          }
        }
      },
    );

    return () => {
      RNPusherPushNotifications.setOnSubscriptionsChangedListener(null);
    };
  }, [userData?.uuid]);

  const createNotificationChannel = async () => {
    if (isAndroid) {
      await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
        importance: AndroidImportance.HIGH,
      });
    }
  };

  useEffect(() => {
    setAppBadge(unreadNotificationData?.results?.up_notifications.length ?? 0);
    setBadgeCount(unreadNotificationData?.results?.up_notifications.length ?? 0);
  }, [unreadNotificationData]);

  // removing else block from here because notifee.setBadgeCount is iOS only method
  const setAppBadge = async (count: number) => {
    if (isiOS) {
      PushNotificationIOS.setApplicationIconBadgeNumber(count);
    }
  };

  const renderScreensBasedOnRole = (role: AuthRoles) => {
    switch (getUserRole(role)) {
      case AuthRoles.UNAUTH_USER:
        return <RootStack.Screen name={AUTH} component={AuthNavigator} />;
      case AuthRoles.GUEST_USER:
        return <RootStack.Screen name={GUEST} component={GuestNavigator} />;
      case AuthRoles.GUEST_TOKEN_USER:
        return <RootStack.Screen name={GUEST} component={GuestNavigator} />;
      case AuthRoles.LOGGEDIN_USER:
        return <RootStack.Screen name={APP} component={AppNavigator} />;
      default:
        return <RootStack.Screen name={AUTH} component={AuthNavigator} />;
    }
  };

  const _handleRegisterClose = useCallback(() => {
    dispatch(setShowGuestInviteModal(false));
  }, [dispatch]);

  const _handleAcceptInvite = useCallback(() => {
    if (inviteGameLinkInfo) {
      setShowAcceptLoading(true);
      dispatch(setShowInviteAcceptModal(false));
      dispatch(
        joinPickupGame({
          gameId: inviteGameLinkInfo?.gameId,
          gameDayId: inviteGameLinkInfo?.gameDayId,
          invitedBy: inviteGameLinkInfo?.inviteBy,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            dispatch(setInvitedGameInfo(null));
            dispatch(setPickupGameDetailData(null));
            setTimeout(() => {
              navigate(BRACKET_PICKUP_PICKLEBALL, {
                screen: GAME_DETAILS,
                params: {
                  gameId: inviteGameLinkInfo?.gameId,
                  isOrganizer: false,
                  gameDayId: inviteGameLinkInfo?.gameDayId,
                  routeFrom: BracketBuilderEnum.InviteCard,
                  isGameDayInvite: inviteGameLinkInfo.isGameDayInvite,
                },
              });
            }, Timeout.timeout150);
          }
        })
        .finally(() => setShowAcceptLoading(false));
    }
  }, [dispatch, inviteGameLinkInfo]);

  return (
    <NavigationContainer
      ref={navigationRef}
      onStateChange={() => {
        const currentRoute = navigationRef?.current?.getCurrentRoute();
        const currentRouteName = currentRoute?.name || '';
        amplitudeTrackEvent(`${currentRouteName} Screen`, userProps, {
          screenName: currentRouteName,
        });
      }}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {renderScreensBasedOnRole(role)}
      </RootStack.Navigator>
      <NoInternet />
      <ActivityIndicatorComponent withModal visible={inviteLinkIndicator} />
      <InviteGameLinkModal
        showBlurBackground
        disableOutsideClick
        onRequestClose={() => {
          dispatch(setShowInviteAcceptModal(false));
          dispatch(setInvitedGameInfo(null));
          dispatch(setPickupGameDetailData(null));
        }}
        isVisible={showInviteAcceptModal}
        onPressAccept={_handleAcceptInvite}
        onPressDecline={() => {
          dispatch(setShowInviteAcceptModal(false));
          dispatch(setInvitedGameInfo(null));
          dispatch(setPickupGameDetailData(null));
        }}
        inviteGameLinkInfo={inviteGameLinkInfo}
        acceptLoading={showAcceptLoading}
      />
      <GameInviteGuest
        inviteGameLinkInfo={inviteGameLinkInfo}
        isVisible={showGuestInviteModal}
        onRequestClose={_handleRegisterClose}
      />
    </NavigationContainer>
  );
};

export default RootNavigator;
