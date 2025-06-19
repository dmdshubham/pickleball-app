import React, { useEffect, useState } from 'react';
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
import { navigationRef } from '../utils/navUtils';
import { APP, AUTH, GUEST } from '@constants/screens';
import { AppStateEnum, AuthRoles } from '@enums/ENUM';
import { getUserRole } from '@utils/authRoles';
import { RootState } from '@redux/store';
import { sentrySetUser } from '@analytics/sentryAnalytics';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import useAppState from '@hooks/useAppState';
import { subscribeToInterest } from '@utils/pushNotificationUtils';
import { useDeepLinkHandler } from '@redux/hooks/useDeepLinkHandler';
import { handleNotification } from '@utils/notificationHandler';
import { NotificationEvents } from '@constants/common';
import DeviceInfo from 'react-native-device-info';
import { Platform } from 'react-native';
import { check, PERMISSIONS, RESULTS } from 'react-native-permissions';
import useLocationPermission from '@hooks/useLocationPermission';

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
  const { updateLocationPermission } = useLocationPermission();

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

  useEffect(() => {
    if (!userData?.uuid) return;

    RNPusherPushNotifications.setInstanceId(Config.BEAM_INSTANCE_ID);
    RNPusherPushNotifications.on(NotificationEvents.REGISTERED, () => {
      subscribeToInterest(userData.uuid);
    });

    RNPusherPushNotifications.on(
      NotificationEvents.NOTIFICATION,
      notification => handleNotification(notification, appState),
    );

    RNPusherPushNotifications.setOnSubscriptionsChangedListener(interests => {
      subscribeToInterest(interests);
    });

    const checkLocationPermission = async () => {
      const gpsEnabled = await DeviceInfo.isLocationEnabled();

      if (!gpsEnabled) {
        updateLocationPermission(false);
        return;
      }
      const permission = Platform.select({
        ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
        android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      });

      const result = await check(permission);

      if (result === RESULTS.GRANTED) {
        updateLocationPermission(true);
      } else if (result === RESULTS.DENIED || result === RESULTS.BLOCKED) {
        updateLocationPermission(false);
      } else {
        updateLocationPermission(false);
      }
    };

    if (appState === AppStateEnum.ACTIVE) {
      // Just recheck location permission when the app is active
      checkLocationPermission();
    }

    return () => {
      RNPusherPushNotifications.setOnSubscriptionsChangedListener(null);
    };
  }, [userData?.uuid, appState]);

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
