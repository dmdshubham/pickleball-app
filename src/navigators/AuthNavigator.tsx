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
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthStack = createStackNavigator();

const AuthNavigator = () => {
  const [savedStatus, setSavedStatus] = React.useState('');
  const checkVerification = async () => {
    let testData = await AsyncStorage.getItem('verificationScreen');
    if(testData) {
      setSavedStatus(testData);
    } else {
      setSavedStatus('');
    }
  };
  checkVerification();

  console.log('here->', savedStatus);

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
    </AuthStack.Navigator>
  );
};

export default AuthNavigator;
