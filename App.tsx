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
import RNPusherPushNotifications from 'react-native-pusher-push-notifications';
import { isiOS } from './src/constants/platform';

initializeSentry();

const App = () => {
  useEffect(() => {
    firebase.initializeApp(firebaseConfig);
    // TODO: time being i am commenting this else it will triggers unnecessory bg geo location events
    // utility function for background geolocation
    // const cleanupBackgroundGeolocation = configureBackgroundGeolocation();
    // Cleanup on unmount
    // return cleanupBackgroundGeolocation;
    RNPusherPushNotifications.setInstanceId('PUSHER_BEAMS_INSTANCE_ID');//TODO: need to get this from client

    RNPusherPushNotifications.on('notification', handleNotification);
    initializeSDKs();
    return () => {
      unregisterAdjust();
    };
  }, []);

  // Handle notifications received
const handleNotification = notification => {
  console.log(notification);

  // iOS app specific handling
  if (isiOS) {
    switch (notification.appState) {
      case 'inactive':
      // inactive: App came in foreground by clicking on notification.
      //           Use notification.userInfo for redirecting to specific view controller
      case 'background':
      // background: App is in background and notification is received.
      //             You can fetch required data here don't do anything with UI
      case 'active':
      // App is foreground and notification is received. Show a alert or something.
      default:
        break;
    } }else {
        // console.log("android handled notification...");
    }
  }
};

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
