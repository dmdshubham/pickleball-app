import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigation from './authNavigation';
import OnboardingNavigation from './onboardingNavigation';

export default function appNavigation() {
  // TODOD: We have to replace below with actual user authentication and onboarding status check
  const user = { name: "" };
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
