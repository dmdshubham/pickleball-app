import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from '../constants/screens';
import CommonWebView from '@components/WebView';
import ProfileRating from '@screens/ProfileRating';

const ProfileRatingStack = createStackNavigator();

const ProfileRatingNavigator = () => {
  return (
    <ProfileRatingStack.Navigator initialRouteName={screens.PROFILE_RATING} screenOptions={{ headerShown: false }}>
      <ProfileRatingStack.Screen name={screens.PROFILE_RATING} component={ProfileRating} />
      <ProfileRatingStack.Screen name={screens.COMMON_WEBVIEW} component={CommonWebView} />
    </ProfileRatingStack.Navigator>
  );
};

export default ProfileRatingNavigator;
