import * as Sentry from '@sentry/react-native';
import Config from 'react-native-config';
import moment from 'moment';
import DeviceInfo from 'react-native-device-info';
import { PlatfromType } from '@enums/ENUM';
import { isAndroid } from '@constants/platform';
import { UserDataTypeProps } from '../types/common';


export const initializeSentry = () => {
  Sentry.init({
    dsn: Config.SENTRY_DSN,
    enableAutoSessionTracking: true,
    debug: false,
  });
};

export const sentryCaptureException = (
  err: Error | unknown,
  message: string,
) => {
  Sentry.captureException(new Error(String(err)), scope =>
    scope.setTransactionName(message),
  );
};

export const sentryCaptureEvent = async () => {  
  const deviceModel = await DeviceInfo.getDeviceName();
  const carrier = await DeviceInfo.getCarrier();
  const deviceId = await DeviceInfo.getUniqueId();
  const appVersion = DeviceInfo.getVersion(); 
  const buildNumber = DeviceInfo.getBuildNumber();
  Sentry.captureEvent({
    timestamp: moment().unix(),
    platform: isAndroid ? PlatfromType.ANDROID : PlatfromType.IOS,
    environment: Config.ENV,
    tags: {
      deviceName: deviceModel,
      networkInformation: carrier,
      deviceId: deviceId,
      appVersion:`${appVersion} ${buildNumber}`
    },
  });
};

export const sentryCaptureMessage = (message: string) => {
  Sentry.captureMessage(message);
};

export const sentrySetUser = async (userData: UserDataTypeProps | null) => {
  Sentry.setUser({
    id: userData?.uuid,
    email: userData?.email,
    username: userData?.first_name,
  });
};
