import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import { useConnection } from '@sendbird/uikit-react-native';
import { navigationRef } from '../utils/navUtils';
import { APP, AUTH, GUEST } from '@constants/screens';
import { useSelector } from 'react-redux';
import { AuthRoles } from '@enums/ENUM';
import { getUserRole } from '@utils/authRoles';
import GuestNavigator from './GuestNavigator';
import { useEmailVarification } from '@redux/hooks/useEmailVarification';
import { RootState } from '@redux/store';
import { sentrySetUser } from '@analytics/sentryAnalytics';
import { useInviteGameLink } from '@redux/hooks/useInviteGameLInk';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps  from '@hooks/useUserTrackingProps';
import { Adjust } from 'react-native-adjust';
import { Linking } from 'react-native';

const RootStack = createStackNavigator();

const RootNavigator = () => {
  const [user, setUser] = useState(null);
  const state = useSelector((state: RootState) => state);
  const { role } = state.reducer.authRoles;
  const { userData } = state?.reducer?.getUserDetails;
  const { connect } = useConnection();
  // TODO: connect to sendbird User and fetch the data from API
  const userProps = useUserTrackingProps();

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

  useEmailVarification();
  useInviteGameLink();
  sentrySetUser(userData);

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

  useEffect(() => {
    const handleOpenURL = async (event) => {
      const { url } = event;
      console.log("handleOpenURL::", url);
      try {
        Adjust.processAndResolveDeeplink(url, (resolvedLink) => {
          console.log('Resolved Adjust Link:', resolvedLink);
        });
      } catch (error) {
        console.error('Error processing Adjust deep link:', error);
      }
    };
  
    Linking.addEventListener('url', handleOpenURL);
    return () => Linking.removeAllListeners('url');
  }, []);

  return (
    <NavigationContainer 
      ref={navigationRef}
      onStateChange={() => {
        const currentRoute = navigationRef?.current?.getCurrentRoute();
        const currentRouteName = currentRoute?.name || '';
        amplitudeTrackEvent(`${currentRouteName} Screen`, userProps, {
          screenName: currentRouteName,     
        });
      }}
    >
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {renderScreensBasedOnRole(role)}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};
export default RootNavigator;
