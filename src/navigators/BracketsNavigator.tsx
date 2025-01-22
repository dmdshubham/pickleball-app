import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import BracketBuilder from '@screens/BracketBuilder';
import GamesCreated from '@screens/BracketBuilder/GameCreated';
const Stack = createStackNavigator();
import {
  BRACKET_GAME_CREATED,
  BRACKET_PICKUP_PICKLEBALL,
  PICKUP_CREATED_GAMES,
} from '@constants/screens';
import PickupCreatedGames from '@screens/BracketBuilder/PickupCreatedGames';

const BracketsNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={BRACKET_PICKUP_PICKLEBALL}
      screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name={BRACKET_PICKUP_PICKLEBALL}
        component={BracketBuilder}
      />
      <Stack.Screen
        name={PICKUP_CREATED_GAMES}
        component={PickupCreatedGames}
      />
      <Stack.Screen name={BRACKET_GAME_CREATED} component={GamesCreated} />
    </Stack.Navigator>
  );
};

export default BracketsNavigator;
