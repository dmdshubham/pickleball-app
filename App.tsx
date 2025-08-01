import React, { useState } from 'react';
import { Provider } from 'react-redux';
import * as Sentry from '@sentry/react-native';
import store from './src/redux/store';
import { initializeSentry } from './src/analytics/sentryAnalytics';
import { ThemeProvider } from './src/styles/theme/ThemeProvider';
import MainApp from './MainApp';
import SplashScreen from './src/components/SplashScreen';
import { SafeAreaProvider } from 'react-native-safe-area-context';

initializeSentry();

const App = () => {
  const [animationCompleted, setAnimationComplete] = useState<boolean>(false);
  const changeAnimationStatus = (param: boolean) => {
    setAnimationComplete(param);
  };
  return (
    <>
      {!animationCompleted ? (
        <SplashScreen onFinish={changeAnimationStatus} />
      ) : (
        <SafeAreaProvider>
          <ThemeProvider>
            <Provider store={store}>
              <MainApp />
            </Provider>
          </ThemeProvider>
        </SafeAreaProvider>
      )}
    </>
  );
};

export default Sentry.wrap(App);
