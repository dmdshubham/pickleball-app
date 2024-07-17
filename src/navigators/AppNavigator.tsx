import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import  TabNavigator from '../navigators/TabNavigator';

const AppStack = createStackNavigator();

const AppNavigator = () => (
<<<<<<< HEAD
       <TabNavigator />   
=======
  <AppStack.Navigator>
    <AppStack.Screen name={HOME_FEED} component={HomeFeed} />
  </AppStack.Navigator>
>>>>>>> f2fe83b116208359863206436818d3a6f92751b4
);

export default AppNavigator;
