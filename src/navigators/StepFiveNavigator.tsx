import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from '../constants/screens';
import StepFive from '@screens/authentication/profile/rating/StepFive/StepFive';
import CommonWebView from '@components/WebView';

const StepFiveStack = createStackNavigator();

const StepFiveNavigator = () => {
  return (
    <StepFiveStack.Navigator initialRouteName={screens.STEP_FIVE} screenOptions={{ headerShown: false }}>
      <StepFiveStack.Screen name={screens.STEP_FIVE} component={StepFive} />
      <StepFiveStack.Screen name={screens.COMMON_WEBVIEW} component={CommonWebView} />
    </StepFiveStack.Navigator>
  );
};

export default StepFiveNavigator;

