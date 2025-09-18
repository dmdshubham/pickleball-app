/**
 * @format
 */

import { AppRegistry, Platform } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import 'react-native-get-random-values';
import messaging from '@react-native-firebase/messaging';
import notifee from '@notifee/react-native';

messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);
  const sendbirdData = JSON.parse(remoteMessage.data.sendbird);
  const senderName = sendbirdData.sender?.name || 'Unknown Sender';
  const messageContent = sendbirdData.message || 'No message content';
  // Display notification using Notifee
  await notifee.displayNotification({
    title: `${senderName}`,
    body: messageContent || 'Group Channel',
    android: {
      channelId: 'default',
      smallIcon: 'ic_notification', // Ensure you have this icon in Android's res/drawable
      pressAction: {
        id: 'default', // You can assign an ID for handling specific actions
        launchActivity: 'default', // Ensure the app launches on press
      },
    },
  });
});
notifee.onBackgroundEvent(async ({ type, detail }) => {
  const { notification, pressAction } = detail;
});

if (__DEV__) {
  import('./ReactotronConfig').then(() => console.log('Reactotron Configured'));
}

AppRegistry.registerComponent(appName, () => App);
