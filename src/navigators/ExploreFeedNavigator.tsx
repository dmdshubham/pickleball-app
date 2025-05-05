import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ExploreFeed from '@screens/ExplorerFeed';
import { COURT_INFO, EXPLORE_FEED } from '@constants/screens';

const Stack = createStackNavigator();

const ExploreFeedNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={EXPLORE_FEED} component={ExploreFeed} />
    </Stack.Navigator>
  );
};

export default ExploreFeedNavigator;
