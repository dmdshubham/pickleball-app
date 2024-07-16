import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from '../constants/screens';
import Login from '../screens/authentication/login/LoginEmail';
import SignupEmail from '../screens/authentication/signup/SignupEmail';
import SignupPassword from '../screens/authentication/signup/SignupPassword';
import SignupAccountExist from '../screens/authentication/signup/SignupAccountExist';
import SignupSuccess from '../screens/authentication/signup/SignupSuccess';
import LoginWithPassword from '../screens/authentication/login/LoginWithPassword';
import LoginSuccess from '../screens/authentication/login/LoginSuccess';
import LoginWelcome from '../screens/authentication/login/LoginWelcome';

const Stack = createStackNavigator();

export default function authNavigation() {
  return (
    <Stack.Navigator initialRouteName={screens.LOGIN_WELCOME}>
      <Stack.Screen name={screens.SIGNUP_EMAIL} component={SignupEmail} options={{ headerShown: false }} />
      <Stack.Screen name={screens.LOGIN_IN} component={Login} options={{ headerShown: false }} />
      <Stack.Screen name={screens.SIGNUP_PASSWORD} component={SignupPassword} options={{ headerShown: false }} />
      <Stack.Screen name={screens.SIGNUP_ACCOUNT_EXIST} component={SignupAccountExist} options={{ headerShown: false }} />
      <Stack.Screen name={screens.SIGNUP_SUCCESS} component={SignupSuccess} options={{ headerShown: false }} />
      <Stack.Screen name={screens.LOGIN_WITH_PASSWORD} component={LoginWithPassword} options={{ headerShown: false }} />
      <Stack.Screen name={screens.LOGIN_SUCCESS} component={LoginSuccess} options={{ headerShown: false }} />
      <Stack.Screen name={screens.LOGIN_WELCOME} component={LoginWelcome} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}
