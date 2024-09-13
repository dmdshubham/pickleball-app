import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import { useConnection } from '@sendbird/uikit-react-native';
import Config from 'react-native-config';
import { navigationRef } from '../utils/navUtils';
import { APP, AUTH, GUEST } from '@constants/screens';
import { useSelector } from 'react-redux';
import { AuthRoles } from '@enums/ENUM';
import { getUserRole } from '@utils/authRoles';
import GuestNavigator from './GuestNavigator';
import { retrieveData } from '@utils/authUtils';
const RootStack = createStackNavigator();

const RootNavigator = () => {
  const [user, setUser] = useState(null);
  const [isVerifyEmail, setIsVerifyEmail] = useState(false);
  const state = useSelector((state: RootState) => state);
  const { role } = state.reducer.authRoles;
  const { connect } = useConnection();
  // TODO: connect to sendbird User and fetch the data from API

  const emailCheck = async () => {
    const verificationScreen = await retrieveData('verificationScreen');
    if (verificationScreen && verificationScreen === 'true') {
      setIsVerifyEmail(true);
    } else {
      setIsVerifyEmail(false);
    }
    console.log('isVerifyEmail', isVerifyEmail, role);
  };

  useEffect(() => {
    emailCheck();
    const connectSendbird = () => {
      connect(`${Config.USER_ID}`, {
        nickname: `${Config.NICK_NAME}`,
        accessToken: `${Config.ACCESS_TOKEN}`,
      })
        .then(user => {
          setUser(user);
        })
        .catch(_err => {
          console.log('Error::', _err);
        });
    };
    connectSendbird();
    console.log('isVerifyEmail', isVerifyEmail);
  }, []);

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
    <NavigationContainer ref={navigationRef}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {isVerifyEmail
          ? renderScreensBasedOnRole(AuthRoles.GUEST_USER)
          : renderScreensBasedOnRole(role)}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};
export default RootNavigator;
