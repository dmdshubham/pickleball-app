import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeFeed from '../screens/home/HomeFeed';
import { HOME_FEED } from '@constants/screens';

const AppStack = createStackNavigator();

const AppNavigator = () => (
  <AppStack.Navigator>
    <AppStack.Screen name={HOME_FEED} component={HomeFeed} />
  </AppStack.Navigator>
);

export default AppNavigator;
