import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import  TabNavigator from '../navigators/TabNavigator';
import * as screens from '../constants/screens';
import { NavigationContainer } from '@react-navigation/native';
import HomeFeed from '@screens/HomeFeed';
import HomeNavigator from './HomeNavigator';

const AppStack = createStackNavigator();

const AppNavigator = () => {
  return (
    <AppStack.Navigator
      screenOptions={{ headerShown: false }}>
      <AppStack.Screen
        name={screens.TAB_NAVIGATOR}
        component={TabNavigator}
      />
      <AppStack.Screen
        name={screens.HOME_NAVIGATOR}
        component={HomeNavigator}
      />
    </AppStack.Navigator>
  );
};

export default AppNavigator;
