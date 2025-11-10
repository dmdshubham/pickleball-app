import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from '../constants/screens';
import ChatFeed from '@screens/Chats';
import EventsTourney from '@screens/EventsTourney';
import CenterActionButtons from '@screens/CenterActionButtons';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import {
  setShowActionSheet,
  setShowSignupModal,
} from '@redux/reducers/bottomTabActionSlice';
import ExploreNearBy from '@screens/HomeFeed/ExploreNearBy';
import GameDetails from '@screens/BracketBuilder/GameDetails';
import MyGames from '@screens/BracketBuilder/MyGames';

const AppStack = createStackNavigator();

const ExploreNavigator = () => {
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
      <AppStack.Navigator screenOptions={{ headerShown: false }}>
        <AppStack.Screen
          name={screens.EXPLORE_NEARBY}
          component={ExploreNearBy}
        />
        <AppStack.Screen name={screens.MESSAGE_FEED} component={ChatFeed} />
        <AppStack.Screen
          name={screens.EVENTS_TOURNEY}
          component={EventsTourney}
        />
        <AppStack.Screen name={screens.MY_GAMES} component={MyGames} />
        <AppStack.Screen name={screens.GAME_DETAILS} component={GameDetails} />
      </AppStack.Navigator>
    </>
  );
};

export default ExploreNavigator;
