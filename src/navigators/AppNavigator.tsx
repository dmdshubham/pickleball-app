import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import  TabNavigator from '../navigators/TabNavigator';

const AppStack = createStackNavigator();

const AppNavigator = () => (
    //  <AppStack.Navigator>
       <TabNavigator />
    //  </AppStack.Navigator>
   
);

export default AppNavigator;