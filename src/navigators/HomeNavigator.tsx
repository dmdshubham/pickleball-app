import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from '../constants/screens';
import SetStatus from '@screens/SetStatus';
import AvailabilitySet from '@screens/SetStatus/AvailabilitySet';
import GameResults from '@screens/SetStatus/GameResults';
import SavedGames from '@screens/SetStatus/SavedGames';

const AuthStack = createStackNavigator();

const HomeNavigator = () => {
  return (
    <AuthStack.Navigator
      initialRouteName={screens.SET_STATUS}
      screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name={screens.SET_STATUS} component={SetStatus} />
      <AuthStack.Screen name={screens.AVAILABILITY_SET} component={AvailabilitySet} />
      <AuthStack.Screen name={screens.GAME_RESULTS} component={GameResults} />
      <AuthStack.Screen name={screens.SAVED_GAMES} component={SavedGames} />
    </AuthStack.Navigator>
  );
};

export default HomeNavigator;
