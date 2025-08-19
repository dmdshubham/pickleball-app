import React, { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import * as Sentry from '@sentry/react-native';
import store from './src/redux/store';
import { initializeSentry } from './src/analytics/sentryAnalytics';
import { ThemeProvider } from './src/styles/theme/ThemeProvider';
import MainApp from './MainApp';
import SplashScreen from './src/components/SplashScreen';
import { LogBox } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { isAndroid, isiOS } from './src/constants/platform';
import PushNotificationIOS from '@react-native-community/push-notification-ios';

initializeSentry();

const App = () => {
  const [animationCompleted, setAnimationComplete] = useState<boolean>(false);
  const changeAnimationStatus = (param: boolean) => {
    setAnimationComplete(param);
  };
  // LogBox.ignoreAllLogs();  // Uncomment when neded

  const createNotificationChannel = async () => {
    if (isAndroid) {
      await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
        importance: AndroidImportance.HIGH,
      });
    }
  };

  // Display the Notification
  const displayNotification = async message => {
    const sendbirdData = JSON.parse(message.data.sendbird); // Parse the sendbird JSON string
    const senderName = sendbirdData.sender?.name || 'Unknown Sender';
    const messageContent = sendbirdData.message || 'No message content';

    await notifee.displayNotification({
      title: `${senderName}`,
      body: messageContent || 'Group Channel',
      data: message.data,
      android: {
        channelId: 'default',
        pressAction: {
          id: 'default', // You can assign an ID for handling specific actions
          launchActivity: 'default', // Ensure the app launches on press
        },
      },
    });
  };

  useEffect(() => {
    createNotificationChannel();
    // Foreground message handler
    const unsubscribeForeground = messaging().onMessage(async remoteMessage => {
      console.log('Foreground message:', remoteMessage);
      displayNotification(remoteMessage);
    });

    // Background and terminated message handler
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('Background message:', remoteMessage);
      displayNotification(remoteMessage);
    });
    setAppBadge(0); // Temprary setting it to 0 , it will change once unread notification count will handle
    return () => {
      unsubscribeForeground();
    };
  }, []);
  const setAppBadge = async (count: number) => {
    if (isiOS) {
      PushNotificationIOS.setApplicationIconBadgeNumber(count);
    } else {
      await notifee.setBadgeCount(count);
    }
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
