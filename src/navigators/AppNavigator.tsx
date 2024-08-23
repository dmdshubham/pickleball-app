import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import  TabNavigator from '../navigators/TabNavigator';
import * as screens from '../constants/screens';
import SetStatusNavigator from './SetStatusNavigator';
import AddNewCourt from '@screens/AddNewCourt';
import AddCourtSuccess from '@screens/AddNewCourt/AddCourtSuccess';
import ViewCourt from '@screens/AddNewCourt/ViewCourt';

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
      <AppStack.Screen
        name={screens.ADD_NEW_COURT}
        component={AddNewCourt}
      />
      <AppStack.Screen
        name={screens.ADD_COURT_SUCCESS}
        component={AddCourtSuccess}
      />
      <AppStack.Screen
        name={screens.VIEW_COURT}
        component={ViewCourt}
      />
    </AppStack.Navigator>
  );
};

export default AppNavigator;
