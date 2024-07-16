import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigation from './authNavigation';
import OnboardingNavigation from './onboardingNavigation';

export default function appNavigation() {
  /*  TODO: We have to replace below with actual user authentication 
        and onboarding status check
        also create navigators accordingly 
    */
  const user = { name: 'nuventure' };
  return (
    <NavigationContainer>
      {!user.name ? (
        <AuthNavigation />
      ) : (
        <OnboardingNavigation />
      )}
    </NavigationContainer>
  );
}
