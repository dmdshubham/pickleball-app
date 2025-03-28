import React from 'react';
import {
  CardStyleInterpolators,
  createStackNavigator,
  TransitionSpecs,
} from '@react-navigation/stack';
import * as screens from '../constants/screens';
import MyAccount from '@screens/HomeFeed/MyAccount';
import HomeFeed from '@screens/HomeFeed';
import YourProfile from '@screens/HomeFeed/YourProfile';
import Account from '@screens/HomeFeed/Account';
import ChangeEmail from '@screens/HomeFeed/Account/EmailAddress';
import ChangePassword from '@screens/HomeFeed/Account/ChangePassword';
import Subscription from '@screens/HomeFeed/Subscription';
import SelectLanguage from '@screens/HomeFeed/SelectLanguage';
import PaddleUnlocked from '@screens/PaddlePassport/components/PaddleUnlocked';
import PaddlePassport from '@screens/PaddlePassport';
import DuprConnection from '@screens/ProfileRating/DuprConnection/DuprConnection';
import FinalRatings from '@screens/ProfileRating/FinalRatings';
import Help from '@screens/HomeFeed/Help';
import CalenderFeed from '@screens/CalendarFeed';
import UserProfile from '@screens/UserProfile';
import ChangePhoneNumber from '@screens/HomeFeed/Account/ChangePhoneNumber';
import AppSettings from '@screens/HomeFeed/Account/AppSettings';
import GameList from '@screens/HomeFeed/GameList';
import ChatFeed from '@screens/Chats';
import EventsTourney from '@screens/EventsTourney';
import PendingInvite from '@screens/UserProfile/PendingInvite';
import RequestList from '@screens/UserProfile/RequestList';

const AppStack = createStackNavigator();

const HomeStackNavigator = () => {
  return (
    <AppStack.Navigator screenOptions={{ headerShown: false }}>
      <AppStack.Screen name={screens.HOME_FEED} component={HomeFeed} />
      <AppStack.Screen
        name={screens.MY_ACCOUNT}
        options={{
          transitionSpec: {
            open: TransitionSpecs.TransitionIOSSpec,
            close: TransitionSpecs.TransitionIOSSpec,
          },
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
        }}
        component={MyAccount}
      />
      <AppStack.Screen name={screens.YOUR_PROFILE} component={YourProfile} />
      <AppStack.Screen name={screens.ACCOUNT_SETTINGS} component={Account} />
      <AppStack.Screen name={screens.CHANGE_EMAIL} component={ChangeEmail} />
      <AppStack.Screen
        name={screens.CHANGE_PHONE_NUMBER}
        component={ChangePhoneNumber}
      />
      <AppStack.Screen
        name={screens.CHANGE_PASSWORD}
        component={ChangePassword}
      />
      <AppStack.Screen name={screens.APP_SETTINGS} component={AppSettings} />
      <AppStack.Screen name={screens.HELP_SUPPORT} component={Help} />
      <AppStack.Screen name={screens.SUBSCRIPTION} component={Subscription} />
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
      <AppStack.Screen name={screens.FINAL_RATINGS} component={FinalRatings} />
      <AppStack.Screen name={screens.CALENDAR_FEED} component={CalenderFeed} />
      <AppStack.Screen name={screens.USER_PROFILE} component={UserProfile} />
      <AppStack.Screen name={screens.GAME_LIST} component={GameList} />
      <AppStack.Screen name={screens.MESSAGE_FEED} component={ChatFeed} />
      <AppStack.Screen
        name={screens.EVENTS_TOURNEY}
        component={EventsTourney}
      />
      <AppStack.Screen
        name={screens.PENDING_INVITE}
        component={PendingInvite}
      />
      <AppStack.Screen name={screens.REQUEST_LIST} component={RequestList} />
    </AppStack.Navigator>
  );
};

export default HomeStackNavigator;
