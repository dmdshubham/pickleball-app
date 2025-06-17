import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import RNPusherPushNotifications from 'react-native-pusher-push-notifications';

export const subscribeToInterest = (interest: string) => {
  RNPusherPushNotifications.subscribe(
    interest,
    (statusCode, response) => {
      sentryCaptureException(
        `${statusCode} ${response}`,
        sentryEvents.NOTIFICATION_SUBSCRIPTION_ERROR
      );
    },
    () => {}
  );
};

export const unsubscribeFromInterest = (interest: string) => {
  RNPusherPushNotifications.unsubscribe(interest);
};
