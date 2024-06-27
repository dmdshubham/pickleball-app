import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import SignupEmail from './src/modules/Authentication/Singup/SignupEmail';
import SignupPassword from './src/modules/Authentication/Singup/SignupPassword';
import SignupAccountExist from './src/modules/Authentication/Singup/SignupAccountExist';
import SignupSuccess from './src/modules/Authentication/Singup/SignupSuccess';
import * as screens from './src/constants/screens';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={screens.SIGNUP_EMAIL}>
        <Stack.Screen name={screens.SIGNUP_EMAIL} component={SignupEmail} options={{headerShown: false}} />
        <Stack.Screen name={screens.SIGNUP_PASSWORD} component={SignupPassword} options={{headerShown: false}} />
        <Stack.Screen name={screens.SIGNUP_ACCOUNT_EXIST} component={SignupAccountExist} options={{headerShown: false}} />
        <Stack.Screen name={screens.SIGNUP_SUCCESS} component={SignupSuccess} options={{headerShown: false}} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
