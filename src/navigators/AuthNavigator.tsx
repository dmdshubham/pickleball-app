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
import StepOne from '../screens/authentication/profile/personalInfo/StepOne/StepOne';
import StepTwo from '../screens/authentication/profile/personalInfo/StepTwo/StepTwo';
import StepThree from '../screens/authentication/profile/personalInfo/StepThree/StepThree';
import StepFour from '../screens/authentication/profile/personalInfo/StepFour/StepFour';
<<<<<<< HEAD
import AppNavigator from './AppNavigator';
=======
import StepSix from '../screens/authentication/profile/personalInfo/StepSix';
import FinalSuccess from '@screens/authentication/success/FinalSuccess';
>>>>>>> f2fe83b116208359863206436818d3a6f92751b4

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
      <AuthStack.Screen name={screens.STEP_ONE} component={StepOne} />
      <AuthStack.Screen name={screens.STEP_TWO} component={StepTwo} />
      <AuthStack.Screen name={screens.STEP_THREE} component={StepThree} />
      <AuthStack.Screen name={screens.STEP_FOUR} component={StepFour} />
<<<<<<< HEAD
      <AuthStack.Screen name={screens.BOTTOM_TAB} component={AppNavigator} />
=======
      <AuthStack.Screen name={screens.STEP_SIX} component={StepSix} />
      <AuthStack.Screen name={screens.FINAL_SUCCESS} component={FinalSuccess} />
>>>>>>> f2fe83b116208359863206436818d3a6f92751b4
    </AuthStack.Navigator>
  );
};

export default AuthNavigator;

