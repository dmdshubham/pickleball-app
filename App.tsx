import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from './src/constants/screens';
import Login from './src/modules/authentication/login/LoginEmail';
import SignupEmail from './src/modules/authentication/Signup/SignupEmail';
import SignupPassword from './src/modules/authentication/Signup/SignupPassword';
import SignupAccountExist from './src/modules/authentication/Signup/SignupAccountExist';
import SignupSuccess from './src/modules/authentication/Signup/SignupSuccess';
import LoginWithPassword from './src/modules/authentication/login/LoginWithPassword';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={screens.SIGNUP_EMAIL}>
        <Stack.Screen name={screens.SIGNUP_EMAIL} component={SignupEmail} options={{headerShown: false}} />
        <Stack.Screen name={screens.LOGIN_IN} component={Login} options={{headerShown: false}} />
        <Stack.Screen name={screens.SIGNUP_PASSWORD} component={SignupPassword} options={{headerShown: false}} />
        <Stack.Screen name={screens.SIGNUP_ACCOUNT_EXIST} component={SignupAccountExist} options={{headerShown: false}} />
        <Stack.Screen name={screens.SIGNUP_SUCCESS} component={SignupSuccess} options={{headerShown: false}} />
        <Stack.Screen name={screens.LOGIN_WITH_PASSWORD} component={LoginWithPassword} options={{headerShown: false}} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
