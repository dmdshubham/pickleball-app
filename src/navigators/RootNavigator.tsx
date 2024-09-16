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
import branch from 'react-native-branch';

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
    // Subscribe to Branch deep link events
    const unsubscribe = branch.subscribe(({ error, params }) => {
      console.log('Branch deep link subscription triggered', params);

      if (error) {
        console.error('Error from Branch: ', error);
        return;
      }

      if (params && params['+non_branch_link']) {
        // currently branch link is non branch link we should configure properly
        const isVerificationLink = params['+non_branch_link']
          .toString()
          .includes('pickleballgo://emailverification/');

        if (isVerificationLink) {
          const tokennumber = params['+non_branch_link']
            .toString()
            .replace('pickleballgo://emailverification/', '');

          if (tokennumber) {
            // console.log(tokennumber ,"token number")
            // storeData('emailVerificationToken', tokennumber);
            // emailVerification(tokennumber);
            console.log(tokenNumber,"tokennumber")
          }
        } else {
          console.log('No Branch deep link clicked');
        }
      }
    });

    return () => {
      unsubscribe();
    };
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
        {renderScreensBasedOnRole(role)}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};
export default RootNavigator;
