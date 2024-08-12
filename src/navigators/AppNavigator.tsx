import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import  TabNavigator from '../navigators/TabNavigator';
import * as screens from '../constants/screens';
import HomeStack from './HomeStack';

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
        name={screens.HOME_STACK}
        component={HomeStack}
      />
    </AppStack.Navigator>
  );
};

export default AppNavigator;
