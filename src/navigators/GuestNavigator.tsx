import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from '../constants/screens';
import Login from '../screens/Authentication/Login/LoginEmail';
import LoginWithPassword from '../screens/Authentication/Login/LoginWithPassword';
import LoginWelcome from '../screens/Authentication/Login/LoginWelcome';
import AppNavigator from './AppNavigator';
import SignupEmail from '@screens/Authentication/Signup/SignupEmail';
import SignupPassword from '@screens/Authentication/Signup/SignupPassword';
import SignupSuccess from '@screens/Authentication/Signup/SignupSuccess';
import SignupAccountExist from '@screens/Authentication/Signup/SignupAccountExist';
import WebViewScreen from '@screens/Webview';

const GuestStack = createStackNavigator();

const GuestNavigator = () => {
  return (
    <GuestStack.Navigator
      initialRouteName={screens.BOTTOM_TAB}
      screenOptions={{ headerShown: false }}>
      <GuestStack.Screen name={screens.SIGNUP_EMAIL} component={SignupEmail} />
      <GuestStack.Screen name={screens.LOGIN_IN} component={Login} />
      <GuestStack.Screen
        name={screens.SIGNUP_PASSWORD}
        component={SignupPassword}
      />
      <GuestStack.Screen
        name={screens.SIGNUP_ACCOUNT_EXIST}
        component={SignupAccountExist}
      />
      <GuestStack.Screen
        name={screens.SIGNUP_SUCCESS}
        component={SignupSuccess}
      />
      <GuestStack.Screen
        name={screens.LOGIN_WITH_PASSWORD}
        component={LoginWithPassword}
      />
      <GuestStack.Screen
        name={screens.LOGIN_WELCOME}
        component={LoginWelcome}
      />
      <GuestStack.Screen name={screens.BOTTOM_TAB} component={AppNavigator} />
      <GuestStack.Screen name={screens.WEBVIEW} component={WebViewScreen} />
    </GuestStack.Navigator>
  );
};

export default GuestNavigator;
