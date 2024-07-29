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
import StepOne from '../screens/authentication/profile/PersonalInfo/StepOne/StepOne';
import StepTwo from '../screens/authentication/profile/PersonalInfo/StepTwo/StepTwo';
import StepThree from '../screens/authentication/profile/PersonalInfo/StepThree/StepThree';
import ProfileGameInfo from '../screens/ProfileGameInfo';
import ProfileSetLocation from '../screens/ProfileSetLocation';
import ProfileFavCourts from '../screens/ProfileFavCourts';
import AppNavigator from './AppNavigator';
import FinalSuccess from '@screens/FinalSuccess';
import ProfileRating from '@screens/ProfileRating';
import ProfileRatingNavigator from './ProfileRatingNavigator';
import ProfileAvailability from '@screens/ProfileAvailability';
import PersonalInfo from '@screens/authentication/profile/PersonalInfo';

const AuthStack = createStackNavigator();

const AuthNavigator = () => {
  return (
    <AuthStack.Navigator initialRouteName={screens.LOGIN_WELCOME} screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name={screens.SIGNUP_EMAIL} component={SignupEmail} />
      <AuthStack.Screen name={screens.LOGIN_IN} component={Login} />
      <AuthStack.Screen name={screens.SIGNUP_PASSWORD} component={SignupPassword} />
      <AuthStack.Screen name={screens.SIGNUP_ACCOUNT_EXIST} component={SignupAccountExist} />
      <AuthStack.Screen name={screens.SIGNUP_SUCCESS} component={SignupSuccess} />
      <AuthStack.Screen name={screens.LOGIN_WITH_PASSWORD} component={LoginWithPassword} />
      <AuthStack.Screen name={screens.LOGIN_SUCCESS} component={LoginSuccess} />
      <AuthStack.Screen name={screens.LOGIN_WELCOME} component={LoginWelcome} />
      <AuthStack.Screen name={screens.STEP_ONE} component={PersonalInfo} />
      <AuthStack.Screen name={screens.STEP_TWO} component={StepTwo} />
      <AuthStack.Screen name={screens.STEP_THREE} component={StepThree} />
      <AuthStack.Screen name={screens.PROFILE_GAME_INFO} component={ProfileGameInfo} />
      <AuthStack.Screen name={screens.BOTTOM_TAB} component={AppNavigator} />
      <AuthStack.Screen name={screens.PROFILE_SET_LOCATION} component={ProfileSetLocation} />
      <AuthStack.Screen name={screens.PROFILE_FAV_COURTS} component={ProfileFavCourts} />
      <AuthStack.Screen name={screens.FINAL_SUCCESS} component={FinalSuccess} />
      <AuthStack.Screen name={screens.PROFILE_RATING} component={ProfileRating} />
      <AuthStack.Screen name={screens.PROFILE_AVAILABILITY} component={ProfileAvailability} />
      <AuthStack.Screen name={screens.PROFILE_RATING_NAVIGATION} component={ProfileRatingNavigator} />
    </AuthStack.Navigator>
  );
};

export default AuthNavigator;

