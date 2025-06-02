import { sentryCaptureEvent } from '@analytics/sentryAnalytics';
import { isAndroid, isiOS } from '@constants/platform';
import Superwall from '@superwall/react-native-superwall';
import Config from 'react-native-config';
import * as amplitude from '@amplitude/analytics-react-native';
import Purchases from 'react-native-purchases';

export const initializeSDKs = (userData: { uuid: string; }) => {

  const APIKeys = {
    apple: Config.REACT_APP_REVCAT_APPLE_KEY as string,
    google: Config.REACT_APP_REVCAT_ANDROID_KEY as string,
  };

  Purchases.setLogLevel(Purchases.LOG_LEVEL.DEBUG);
  Purchases.configure({
    apiKey: isAndroid ? APIKeys.google : APIKeys.apple,
    appUserID: userData?.uuid,
  });

  //Superwall
  const apiKey = isiOS
    ? Config.IOS_API_KEY_SUPERWALL
    : Config.ANDROID_API_KEY_SUPERWALL;
  if (apiKey) {
    Superwall.configure(apiKey);
  }

  // sentry
  sentryCaptureEvent();

  // Amplitude SDK
  amplitude.init(`${Config.AMLITUDE_API_KEY}`);
};
