import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from './src/constants/screens';
import Login from './src/screens/authentication/login/LoginEmail';
import SignupEmail from './src/screens/authentication/signup/SignupEmail';
import SignupPassword from './src/screens/authentication/signup/SignupPassword';
import SignupAccountExist from './src/screens/authentication/signup/SignupAccountExist';
import SignupSuccess from './src/screens/authentication/signup/SignupSuccess';
import LoginWithPassword from './src/screens/authentication/login/LoginWithPassword';
import LoginSuccess from './src/screens/authentication/login/LoginSuccess';
import LoginWelcome from './src/screens/authentication/login/LoginWelcome';
import StepOne from './src/screens/authentication/profile/personalInfo/StepOne/StepOne';
import StepTwo from './src/screens/authentication/profile/personalInfo/StepTwo/StepTwo';
import StepThree from './src/screens/authentication/profile/personalInfo/StepThree/StepThree';
import StepFour from './src/screens/authentication/profile/personalInfo/StepFour/StepFour';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={screens.LOGIN_WELCOME}>
        <Stack.Screen name={screens.SIGNUP_EMAIL} component={SignupEmail} options={{ headerShown: false }} />
        <Stack.Screen name={screens.LOGIN_IN} component={Login} options={{ headerShown: false }} />
        <Stack.Screen name={screens.SIGNUP_PASSWORD} component={SignupPassword} options={{ headerShown: false }} />
        <Stack.Screen name={screens.SIGNUP_ACCOUNT_EXIST} component={SignupAccountExist} options={{ headerShown: false }} />
        <Stack.Screen name={screens.SIGNUP_SUCCESS} component={SignupSuccess} options={{ headerShown: false }} />
        <Stack.Screen name={screens.LOGIN_WITH_PASSWORD} component={LoginWithPassword} options={{ headerShown: false }} />
        <Stack.Screen name={screens.LOGIN_SUCCESS} component={LoginSuccess} options={{ headerShown: false }} />
        <Stack.Screen name={screens.LOGIN_WELCOME} component={LoginWelcome} options={{ headerShown: false }} />
        <Stack.Screen name={screens.STEP_ONE} component={StepOne} options={{ headerShown: false }} />
        <Stack.Screen name={screens.STEP_TWO} component={StepTwo} options={{ headerShown: false }} />
        <Stack.Screen name={screens.STEP_THREE} component={StepThree} options={{ headerShown: false }} />
        <Stack.Screen name={screens.STEP_FOUR} component={StepFour} options={{headerShown: false}} />  
      </Stack.Navigator>
    </NavigationContainer>
  );
}
