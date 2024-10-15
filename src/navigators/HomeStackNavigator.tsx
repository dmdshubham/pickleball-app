import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from '../constants/screens';
import MyAccount from '@screens/HomeFeed/MyAccount';
import HomeFeed from '@screens/HomeFeed';
import YourProfile from '@screens/HomeFeed/YourProfile';
import Account from '@screens/HomeFeed/Account';
import ChangeEmail from '@screens/HomeFeed/Account/EmailAddress';
import ChangePassword from '@screens/HomeFeed/Account/ChangePassword';
import Subscription from '@screens/HomeFeed/Subscription';
import HelpAndSupport from '@screens/HomeFeed/HelpAndSupport';
import SelectLanguage from '@screens/HomeFeed/SelectLanguage';
import PaddleUnlocked from '@screens/PaddlePassport/components/PaddleUnlocked';
import PaddlePassport from '@screens/PaddlePassport';
import DuprConnection from '@screens/ProfileRating/DuprConnection/DuprConnection';
import FinalRatings from '@screens/ProfileRating/FinalRatings';

const AppStack = createStackNavigator();

const HomeStackNavigator = () => {
  return (
    <AppStack.Navigator screenOptions={{ headerShown: false }}>
      <AppStack.Screen name={screens.HOME_FEED} component={HomeFeed} />
      <AppStack.Screen name={screens.MY_ACCOUNT} component={MyAccount} />
      <AppStack.Screen name={screens.YOUR_PROFILE} component={YourProfile} />
      <AppStack.Screen name={screens.ACCOUNT_SETTINGS} component={Account} />
      <AppStack.Screen name={screens.CHANGE_EMAIL} component={ChangeEmail} />
      <AppStack.Screen
        name={screens.CHANGE_PASSWORD}
        component={ChangePassword}
      />
      <AppStack.Screen name={screens.HELP_SUPPORT} component={HelpAndSupport} />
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
      <AppStack.Screen
        name={screens.FINAL_RATINGS}
        component={FinalRatings}
      />
    </AppStack.Navigator>
  );
};

export default HomeStackNavigator;
