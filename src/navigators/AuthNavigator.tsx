import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from '../constants/screens';
import Login from '../screens/Authentication/Login/LoginEmail';
import LoginWithPassword from '../screens/Authentication/Login/LoginWithPassword';
import LoginWelcome from '../screens/Authentication/Login/LoginWelcome';
import SignupEmail from '@screens/Authentication/Signup/SignupEmail';
import SignupPassword from '@screens/Authentication/Signup/SignupPassword';
import SignupSuccess from '@screens/Authentication/Signup/SignupSuccess';
import SignupAccountExist from '@screens/Authentication/Signup/SignupAccountExist';
import WebViewScreen from '@screens/Webview';
import ResetPassword from '@screens/ResetPassword';
import ResetPasswordEmailLink from '@screens/ResetPasswordEmailLink';
import NewPassword from '@screens/NewPassword';
import ResetPasswordSuccess from '@screens/ResetPasswordSuccess';
import DeletedAccount from '@screens/Authentication/DeletedAccount';

const AuthStack = createStackNavigator();

const AuthNavigator = () => {
  return (
    <AuthStack.Navigator
      initialRouteName={screens.LOGIN_WELCOME}
      screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name={screens.SIGNUP_EMAIL} component={SignupEmail} />
      <AuthStack.Screen name={screens.LOGIN_IN} component={Login} />
      <AuthStack.Screen
        name={screens.SIGNUP_PASSWORD}
        component={SignupPassword}
      />
      <AuthStack.Screen
        name={screens.SIGNUP_ACCOUNT_EXIST}
        component={SignupAccountExist}
      />
      <AuthStack.Screen
        name={screens.SIGNUP_SUCCESS}
        component={SignupSuccess}
      />
      <AuthStack.Screen
        name={screens.LOGIN_WITH_PASSWORD}
        component={LoginWithPassword}
      />
      <AuthStack.Screen name={screens.LOGIN_WELCOME} component={LoginWelcome} />
      <AuthStack.Screen name={screens.WEBVIEW} component={WebViewScreen} />
      <AuthStack.Screen
        name={screens.RESET_PASSWORD}
        component={ResetPassword}
      />
      <AuthStack.Screen
        name={screens.RESET_PASSWORD_EMAIL_LINK}
        component={ResetPasswordEmailLink}
      />
      <AuthStack.Screen name={screens.NEW_PASSWORD} component={NewPassword} />
      <AuthStack.Screen
        name={screens.RESET_PASSWORD_SUCCESS}
        component={ResetPasswordSuccess}
      />
      <AuthStack.Screen
        name={screens.DELETED_ACCOUNT}
        component={DeletedAccount}
      />
    </AuthStack.Navigator>
  );
};

export default AuthNavigator;
