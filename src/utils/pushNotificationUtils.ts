import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { Timeout } from '@constants/common';
import RNPusherPushNotifications from 'react-native-pusher-push-notifications';

export const subscribeToInterest = (interest: string) => {
  setTimeout(() => {
    RNPusherPushNotifications.subscribe(
      interest,
      (statusCode, response) => {
        sentryCaptureException(
          `${statusCode} ${response}`,
          sentryEvents.NOTIFICATION_SUBSCRIPTION_ERROR
        );
      },
      () => {
        sentryCaptureException(
          '',
          sentryEvents.NOTIFICATION_SUBSCRIPTION_SUCCESS
        );
      }
    );
  }, Timeout.timeout5Sec);
};

export const unsubscribeFromInterest = async () => {
  try {
    RNPusherPushNotifications.clearAllState();
  } catch (e) {
    sentryCaptureException(
      JSON.stringify(e),
      sentryEvents.ADD_FAVORITE_COURT_LOCATION
    );
  }
};
