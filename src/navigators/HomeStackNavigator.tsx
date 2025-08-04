import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from '../constants/screens';
import HomeFeed from '@screens/HomeFeed';
import SelectLanguage from '@screens/HomeFeed/SelectLanguage';
import PaddleUnlocked from '@screens/PaddlePassport/components/PaddleUnlocked';
import PaddlePassport from '@screens/PaddlePassport';
import DuprConnection from '@screens/ProfileRating/DuprConnection/DuprConnection';
import FinalRatings from '@screens/ProfileRating/FinalRatings';
import ChatFeed from '@screens/Chats';
import EventsTourney from '@screens/EventsTourney';
import DuprSuccess from '@screens/ProfileRating/DuprSuccess';
import CenterActionButtons from '@screens/CenterActionButtons';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import {
  setShowActionSheet,
  setShowSignupModal,
} from '@redux/reducers/bottomTabActionSlice';
import GameDetails from '@screens/BracketBuilder/GameDetails';
import MyGames from '@screens/BracketBuilder/MyGames';

const AppStack = createStackNavigator();

const HomeStackNavigator = () => {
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
        <AppStack.Screen name={screens.HOME_FEED} component={HomeFeed} />
        <AppStack.Screen
          name={screens.SELECT_LANGUAGE}
          component={SelectLanguage}
        />
        <AppStack.Screen
          name={screens.PADDLE_UNLOCKED}
          component={PaddleUnlocked}
        />
        <AppStack.Screen
          name={screens.PADDLE_PASSPORT}
          component={PaddlePassport}
        />
        <AppStack.Screen
          name={screens.DUPR_CONNECTION}
          component={DuprConnection}
        />
        <AppStack.Screen
          name={screens.FINAL_RATINGS}
          component={FinalRatings}
        />
        <AppStack.Screen name={screens.DUPR_SUCCESS} component={DuprSuccess} />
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

export default HomeStackNavigator;
