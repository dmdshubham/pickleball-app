import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import  TabNavigator from '../navigators/TabNavigator';
import * as screens from '../constants/screens';
import SetStatusNavigator from './SetStatusNavigator';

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
        name={screens.SET_STATUS_NAVIGATOR}
        component={SetStatusNavigator}
      />
    </AppStack.Navigator>
  );
};

export default AppNavigator;
