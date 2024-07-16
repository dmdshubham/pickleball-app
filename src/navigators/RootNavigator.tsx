import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';

const RootStack = createStackNavigator();

const RootNavigator = () => {
  const [user, setUser] = useState(null);
  //   useEffect(() => {
  //     const checkLoginState = async () => {
  //       const userToken = await AsyncStorage.getItem('userToken');
  //       setUser(userToken);
  //     };
  //     checkLoginState();
  //   }, []);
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
