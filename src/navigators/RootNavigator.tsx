import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import { useConnection } from '@sendbird/uikit-react-native';
import Config from 'react-native-config';
import { navigationRef, replace } from '../utils/navUtils';
import { APP, AUTH } from '@constants/screens';
import { retrieveData } from '@utils/authUtils';
import { Keys } from '@constants/common';
const RootStack = createStackNavigator();

const RootNavigator = () => {
  const [user, setUser] = useState(null);
  const { connect } = useConnection();
  // TODO: connect to sendbird User and fetch the data from API
  useEffect(() => {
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
  }, []);

  useEffect(() => {
    const checkLoginToken = async () => {
      try {
        const token = await retrieveData(Keys.TOKEN);
        if (token) {
          replace(APP);
        } else {
          replace(AUTH);
        }
      } catch (error) {
      } finally {
      }
    };
    checkLoginToken();
  }, []);
  return (
    <NavigationContainer ref={navigationRef}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        <RootStack.Screen name={AUTH} component={AuthNavigator} />
        <RootStack.Screen name={APP} component={AppNavigator} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
