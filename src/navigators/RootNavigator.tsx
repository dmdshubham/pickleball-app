import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import { useConnection } from '@sendbird/uikit-react-native';
import Config from 'react-native-config';
import { navigationRef } from '../utils/navUtils';
import { APP, AUTH } from '@constants/screens';
import { useSelector } from 'react-redux';
const RootStack = createStackNavigator();

const RootNavigator = () => {
  const [user, setUser] = useState(null);
  const state = useSelector((state: RootState) => state); 
  const { isAuthenticated } = state.reducer.authStack ? state.reducer.authStack : null;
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

  return (
    <NavigationContainer ref={navigationRef}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <RootStack.Screen name={APP} component={AppNavigator} />
        ) : (
          <RootStack.Screen name={AUTH} component={AuthNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};
export default RootNavigator;
