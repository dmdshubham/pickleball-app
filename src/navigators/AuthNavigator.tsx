import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from '../constants/screens';
import Login from '../screens/Authentication/Login/LoginEmail';
import LoginWithPassword from '../screens/Authentication/Login/LoginWithPassword';
import LoginSuccess from '../screens/Authentication/Login/LoginSuccess';
import LoginWelcome from '../screens/Authentication/Login/LoginWelcome';
import ProfileGameInfo from '../screens/ProfileGameInfo';
import ProfileSetLocation from '../screens/ProfileSetLocation';
import ProfileFavCourts from '../screens/ProfileFavCourts';
import AppNavigator from './AppNavigator';
import FinalSuccess from '@screens/FinalSuccess';
import ProfileRating from '@screens/ProfileRating';
import ProfileRatingNavigator from './ProfileRatingNavigator';
import ProfileAvailability from '@screens/ProfileAvailability';
import PersonalInfo from '@screens/PersonalInfo';
// import SetStatus from '@screens/SetStatus';
import SignupEmail from '@screens/Authentication/Signup/SignupEmail';
import SignupPassword from '@screens/Authentication/Signup/SignupPassword';
import SignupSuccess from '@screens/Authentication/Signup/SignupSuccess';
import SignupAccountExist from '@screens/Authentication/Signup/SignupAccountExist';
// import AvailabilitySet from '@screens/SetStatus/AvailabilitySet';
// import GameResults from '@screens/SetStatus/GameResults';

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
      <AuthStack.Screen name={screens.LOGIN_SUCCESS} component={LoginSuccess} />
      <AuthStack.Screen name={screens.LOGIN_WELCOME} component={LoginWelcome} />
      <AuthStack.Screen name={screens.PERSONAL_INFO} component={PersonalInfo} />
      <AuthStack.Screen
        name={screens.PROFILE_GAME_INFO}
        component={ProfileGameInfo}
      />
      <AuthStack.Screen name={screens.BOTTOM_TAB} component={AppNavigator} />
      <AuthStack.Screen
        name={screens.PROFILE_SET_LOCATION}
        component={ProfileSetLocation}
      />
      <AuthStack.Screen
        name={screens.PROFILE_FAV_COURTS}
        component={ProfileFavCourts}
      />
      <AuthStack.Screen name={screens.FINAL_SUCCESS} component={FinalSuccess} />
      <AuthStack.Screen
        name={screens.PROFILE_RATING}
        component={ProfileRating}
      />
      <AuthStack.Screen
        name={screens.PROFILE_AVAILABILITY}
        component={ProfileAvailability}
      />
      <AuthStack.Screen
        name={screens.PROFILE_RATING_NAVIGATION}
        component={ProfileRatingNavigator}
      />
      {/* <AuthStack.Screen name={screens.SET_STATUS} component={SetStatus} />
      <AuthStack.Screen
        name={screens.AVAILABILITY_SET}
        component={AvailabilitySet}
      />
      <AuthStack.Screen name={screens.GAME_RESULTS} component={GameResults} /> */}
    </AuthStack.Navigator>
  );
};

export default AuthNavigator;
