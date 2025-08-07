import React, { useEffect, useRef, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useSelector } from 'react-redux';
import RNPusherPushNotifications from 'react-native-pusher-push-notifications';
import Config from 'react-native-config';

import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import GuestNavigator from './GuestNavigator';
import NoInternet from '@screens/NoInternet';

import { useConnection } from '@sendbird/uikit-react-native';
import { navigate, navigationRef } from '../utils/navUtils';
import { APP, AUTH, GROUP_CHANNEL, GUEST } from '@constants/screens';
import { AppStateEnum, AuthRoles } from '@enums/ENUM';
import { getUserRole } from '@utils/authRoles';
import { RootState } from '@redux/store';
import { sentrySetUser } from '@analytics/sentryAnalytics';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import useAppState from '@hooks/useAppState';
import { subscribeToInterest } from '@utils/pushNotificationUtils';
import { useDeepLinkHandler } from '@redux/hooks/useDeepLinkHandler';
import {
  displayLocalNotification,
  handleNavigationFromData,
  requestNotificationPermission,
  setupNotificationChannel,
} from '@utils/notificationHandler';
import { NotificationEvents } from '@constants/common';
import useNotifeeEvents from '@hooks/useNotifeeForegroundHandler';
import { isAndroid, isiOS } from '@constants/platform';
import notifee, { EventType } from '@notifee/react-native';
import { AppState } from 'react-native';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import { getDeviceFingerprint } from '@utils/deepLinking';
import ReactNativeReferrer from 'react-native-referrer';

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


    // Background events (tap/dismiss)
notifee.onBackgroundEvent(async ({ type, detail }) => {
  if (type === EventType.PRESS && detail.notification?.data) {
    handleNavigationFromData(detail.notification.data);
  }
});

  useEffect(() => {
    if (isiOS) {
      PushNotificationIOS.getInitialNotification().then(onNotificationIOS);
      PushNotificationIOS.addEventListener('localNotification', onNotificationIOS);
      return () => {
        PushNotificationIOS.removeEventListener('localNotification');
      };
    }
  }, []);

  const onNotificationIOS = (notification) => {
    const data = notification?.getData();
    if (data && data.userInteraction === 1 && Boolean(data.sendbird)) {
      handleNotificationIosTap(data.sendbird.channel.channel_url);
    }
  };

  const handleNotificationIosTap = (channelUrl) => {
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

      if (isiOS) {
        const fingerprint = await getDeviceFingerprint();
        identifier = fingerprint;
        endpoint = `v2/deep_link/fingerprint/${identifier}`;
      } else if (isAndroid) {
        const referrerString = await ReactNativeReferrer.getReferrer();
        const params = new URLSearchParams(referrerString);
        const linkingToken = params.get('linking_token');
        if (linkingToken) {
          identifier = linkingToken;
          endpoint = `v2/deep_link/token/${identifier}`;
        }
      }

      if (identifier && endpoint) {
        const response = await fetch(`https://your-api.com/${endpoint}`);
        if (response.ok) {
          const data = await response.json();
          const { destinationURL } = JSON.parse(data.payload);
          // parse the data and navigate accordingly
        }
      }
    } catch (error) {
      console.error('Error handling deferred deep link:', error);
      // Handle error or do nothing if no deep link is found
    }
  };

  useEffect(() => {
    requestNotificationPermission();
    handleDeferredDeepLink();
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

  useDeepLinkHandler(); // NOTE : ADD DEEP LINKS INSIDE THIS HOOK ONLY DO NOT CREATE NEW HOOK AND CALL IT HERE.
  useNotifeeEvents();
  useEffect(() => {
    if (!userData?.uuid) return;
    RNPusherPushNotifications.setInstanceId(Config.BEAM_INSTANCE_ID);
    RNPusherPushNotifications.on(NotificationEvents.REGISTERED, () => {
      subscribeToInterest(userData.uuid);
    });
    RNPusherPushNotifications.on(
      NotificationEvents.NOTIFICATION,
      notification => {
        const data = isiOS ? notification?.userInfo?.data : notification?.data;
        if (!data) return;

        if (isiOS) {
          switch (notification.appState) {
            case 'inactive':
            case 'background':
              // App is in background or inactive and notification is received.
              handleNavigationFromData(data);
              break;
            case 'active':
              // App is foreground and notification is received. Show a alert or something.
              displayLocalNotification(notification, data);
              break;
            default:
              break;
          }
        } else {
          if (appState === AppStateEnum.BACKGROUND) {
            return;
          } else if (AppState.currentState === 'active') {
            displayLocalNotification(notification, data);
          }
        }
      },
    );

    return () => {
      RNPusherPushNotifications.setOnSubscriptionsChangedListener(null);
    };
  }, [userData?.uuid]);

  const renderScreensBasedOnRole = (role: AuthRoles) => {
    switch (getUserRole(role)) {
      case AuthRoles.UNAUTH_USER:
        return <RootStack.Screen name={AUTH} component={AuthNavigator} />;
      case AuthRoles.GUEST_USER:
        return <RootStack.Screen name={GUEST} component={GuestNavigator} />;
      case AuthRoles.LOGGEDIN_USER:
        return <RootStack.Screen name={APP} component={AppNavigator} />;
      default:
        return <RootStack.Screen name={AUTH} component={AuthNavigator} />;
    }
  };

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
    </NavigationContainer>
  );
};

export default RootNavigator;
