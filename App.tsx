import React from 'react';
import { Provider } from 'react-redux';

import * as Sentry from '@sentry/react-native';
import store from './src/redux/store';

import { initializeSentry } from './src/analytics/sentryAnalytics';
import { ThemeProvider } from './src/styles/theme/ThemeProvider';
import MainApp from './MainApp';

initializeSentry();

const App = () => {
  return (
    <ThemeProvider>
      <Provider store={store}>
        <MainApp />
      </Provider>
    </ThemeProvider>
  );
};

export default Sentry.wrap(App);
