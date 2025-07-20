import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ExploreFeed from '@screens/ExplorerFeed';
import { EXPLORE_FEED, GAME_DETAILS } from '@constants/screens';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import CenterActionButtons from '@screens/CenterActionButtons';
import {
  setShowActionSheet,
  setShowSignupModal,
} from '@redux/reducers/bottomTabActionSlice';
import GameDetails from '@screens/BracketBuilder/GameDetails';

const Stack = createStackNavigator();

const ExploreFeedNavigator = () => {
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
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={EXPLORE_FEED} component={ExploreFeed} />
        <Stack.Screen name={GAME_DETAILS} component={GameDetails} />
      </Stack.Navigator>
    </>
  );
};

export default ExploreFeedNavigator;
