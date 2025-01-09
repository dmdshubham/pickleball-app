import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { SendbirdUIKitContainer } from '@sendbird/uikit-react-native';
import Config from 'react-native-config';
import { MMKV } from 'react-native-mmkv';
import { PersistGate } from 'redux-persist/integration/react';
import { firebase } from '@react-native-firebase/messaging';
import * as Sentry from '@sentry/react-native';
import { SendbirdGroupChannel } from '@sendbird/uikit-utils';
import RootNavigator from './src/navigators/RootNavigator';
import store, { persistor } from './src/redux/store';
import { platformServices } from './src/services';
import { firebaseConfig } from './firebaseConfig'; //should be from env, will refactor
import DarkUIKitTheme from './src/screens/Chats/theme/DarkUIKitTheme';
import { initializeSDKs } from './src/config/sdkManager';
import { unregisterAdjust } from './src/analytics/analytics';
import { ChatEnum } from './src/constants/common';
import { navigate } from './src/utils/navUtils';
import * as screens from './src/constants/screens';
import { initializeSentry } from './src/analytics/sentryAnalytics';
import { ToastProvider } from './src/utils/toastProvider';
import { ThemeProvider } from './src/styles/theme/ThemeProvider';

initializeSentry();

const App = () => {
  useEffect(() => {
    firebase.initializeApp(firebaseConfig);
    // TODO: time being i am commenting this else it will triggers unnecessory bg geo location events
    // utility function for background geolocation
    // const cleanupBackgroundGeolocation = configureBackgroundGeolocation();
    // Cleanup on unmount
    // return cleanupBackgroundGeolocation;
    initializeSDKs();
    return () => {
      unregisterAdjust();
    };
  }, []);
  const mmkv = new MMKV();

  const handleCreateChannel = async (channel: SendbirdGroupChannel) => {
    try {
      await channel.updateChannel({
        name: ChatEnum.PrivateChat,
        isDistinct: true,
        isDiscoverable: false,
        isPublic: false,
        customType: ChatEnum.PrivateChat,
      });
      navigate(screens.GROUP_CHANNEL, { channelUrl: channel.url });
    } catch (error) {
      console.error('Error updating channel with custom parameters:', error);
    }
  };

  return (
    <ThemeProvider>
      <SendbirdUIKitContainer
        appId={`${Config.APP_ID}`}
        chatOptions={{ localCacheStorage: mmkv }}
        platformServices={platformServices}
        userProfile={{
          onCreateChannel: handleCreateChannel,
        }}
        styles={{ theme: DarkUIKitTheme }}>
        <SafeAreaProvider>
          <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              <ToastProvider>
                <RootNavigator />
              </ToastProvider>
            </PersistGate>
          </Provider>
        </SafeAreaProvider>
      </SendbirdUIKitContainer>
    </ThemeProvider>
  );
};

export default Sentry.wrap(App);
