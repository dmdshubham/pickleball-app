import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from '../constants/screens';
import ProfileRating from '@screens/ProfileRating';
import DuprConnection from '@screens/ProfileRating/DuprConnection/DuprConnection';
import DuprSuccess from '@screens/ProfileRating/DuprSuccess';
import FinalRatings from '@screens/ProfileRating/FinalRatings';

const ProfileRatingStack = createStackNavigator();

const ProfileRatingNavigator = () => {
  return (
    <ProfileRatingStack.Navigator
      initialRouteName={screens.PROFILE_RATING}
      screenOptions={{ headerShown: false }}>
      <ProfileRatingStack.Screen
        name={screens.PROFILE_RATING}
        component={ProfileRating}
      />
      <ProfileRatingStack.Screen
        name={screens.DUPR_CONNECTION}
        component={DuprConnection}
      />
      <ProfileRatingStack.Screen
        name={screens.DUPR_SUCCESS}
        component={DuprSuccess}
      />
      <ProfileRatingStack.Screen
        name={screens.FINAL_RATINGS}
        component={FinalRatings}
      />
    </ProfileRatingStack.Navigator>
  );
};

export default ProfileRatingNavigator;
