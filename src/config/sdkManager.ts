import { sentryCaptureEvent } from '@analytics/sentryAnalytics';
import { isAndroid, isiOS } from '@constants/platform';
import { Environments } from '@enums/ENUM';
import Superwall from '@superwall/react-native-superwall';
import { Adjust, AdjustConfig } from 'react-native-adjust';
import { AdjustOaid } from 'react-native-adjust-oaid';
import Config from 'react-native-config';
import Gleap from 'react-native-gleapsdk';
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

  /** Adjust.com SDK initialisation */
  const env =
    Config.ENV === Environments.DEV || Config.ENV === Environments.STAGE
      ? AdjustConfig.EnvironmentSandbox
      : AdjustConfig.EnvironmentProduction;
  const adjustConfig = new AdjustConfig(`${Config.ADJUST_COM_APP_TOKEN}`, env);
  adjustConfig.setLogLevel(AdjustConfig.LogLevelDebug);
  if (isAndroid) {
    AdjustOaid.readOaid();
  }
  Adjust.initSdk(adjustConfig);

  //Superwall
  const apiKey = isiOS
    ? Config.IOS_API_KEY_SUPERWALL
    : Config.ANDROID_API_KEY_SUPERWALL;
  if (apiKey) {
    Superwall.configure(apiKey);
  }

  // sentry
  sentryCaptureEvent();
  
  // Gleap initialization
  Gleap.initialize(Config.GLEAP_TOKEN + '');
  Gleap.showFeedbackButton(false);

  // Amplitude SDK
  amplitude.init(`${Config.AMLITUDE_API_KEY}`);
};
