import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import SignupEmail from './src/modules/Authentication/Singup/SignupEmail';
import * as screens from './src/constants/screens';
import Login from './src/modules/Authentication/login/loginScreen';
const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={screens.SIGNUP_EMAIL}>
        <Stack.Screen name={screens.SIGNUP_EMAIL} component={SignupEmail} options={{headerShown: false}} />
        <Stack.Screen name={screens.LOGIN_IN} component={Login} options={{headerShown: false}} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
