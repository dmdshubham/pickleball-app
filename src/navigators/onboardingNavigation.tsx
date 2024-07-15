import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from '../constants/screens';
import StepOne from '../screens/authentication/profile/personalInfo/StepOne/StepOne';
import StepTwo from '../screens/authentication/profile/personalInfo/StepTwo/StepTwo';
import StepThree from '../screens/authentication/profile/personalInfo/StepThree/StepThree';
import StepFour from '../screens/authentication/profile/personalInfo/StepFour/StepFour';

const Stack = createStackNavigator();

export default function onboardingNavigation() {
  return (
    <Stack.Navigator initialRouteName={screens.STEP_ONE}>
      <Stack.Screen name={screens.STEP_ONE} component={StepOne} options={{ headerShown: false }} />
      <Stack.Screen name={screens.STEP_TWO} component={StepTwo} options={{ headerShown: false }} />
      <Stack.Screen name={screens.STEP_THREE} component={StepThree} options={{ headerShown: false }} />
      <Stack.Screen name={screens.STEP_FOUR} component={StepFour} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}
