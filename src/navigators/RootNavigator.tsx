import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import { useConnection } from '@sendbird/uikit-react-native';

const RootStack = createStackNavigator();

const RootNavigator = () => {
  const [user, setUser] = useState(null);
  const { connect } = useConnection();
  // TODO: connect to sendbird User and fetch the data from API
  useEffect(() => {
    const connectSendbird =  () => {
      connect('userName', { nickname: '', accessToken: '' })
        .then((user) => {
          setUser(user);
        })
        .catch((_err) => {
          console.log('Error::', _err);
        });
    };
    connectSendbird();
  }, []);

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <RootStack.Screen name="App" component={AppNavigator} />
        ) : (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
