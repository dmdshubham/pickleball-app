import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import BracketBuilder from '@screens/BracketBuilder';
import GamesCreated from '@screens/BracketBuilder/GameCreated';
const Stack = createStackNavigator();
import {
  BRACKET_GAME_CREATED,
  BRACKET_PICKUP_PICKLEBALL,
} from '@constants/screens';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import CenterActionButtons from '@screens/CenterActionButtons';
import {
  setShowActionSheet,
  setShowSignupModal,
} from '@redux/reducers/bottomTabActionSlice';

const BracketsNavigator = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { showActionSheet } = useSelector(
    (state: RootState) => state.reducer.bottomTabActions,
  );
  return (
    <>
      {showActionSheet && (
        <CenterActionButtons
          hideCenterActionButtons={() => dispatch(setShowActionSheet(false))}
          showSignupModal={() => dispatch(setShowSignupModal(true))}
        />
      )}
      <Stack.Navigator
        initialRouteName={BRACKET_PICKUP_PICKLEBALL}
        screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name={BRACKET_PICKUP_PICKLEBALL}
          component={BracketBuilder}
        />
        <Stack.Screen name={BRACKET_GAME_CREATED} component={GamesCreated} />
      </Stack.Navigator>
    </>
  );
};

export default BracketsNavigator;
