import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import GamesCreated from '@screens/BracketBuilder/GameCreated';
import * as screens from '../constants/screens';
import BracketBuilder from '@screens/BracketBuilder';
const Stack = createStackNavigator();

const BracketsNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={screens.BRACKET_BUILDER} component={BracketBuilder} />
      <Stack.Screen
        name={screens.BRACKET_GAME_CREATED}
        component={GamesCreated}
      />
    </Stack.Navigator>
  );
};

export default BracketsNavigator;
