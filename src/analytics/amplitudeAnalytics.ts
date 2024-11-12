import { track } from '@amplitude/analytics-react-native';
import { Revenue, revenue } from '@amplitude/analytics-react-native';
import { isAndroid } from '@constants/platform';
import { PlatfromType } from '@enums/ENUM';
import Config from 'react-native-config';
import DeviceInfo from 'react-native-device-info';

interface RevenueEventProps {
    prodId: string,
    prodPrice: number,
    prodQuantity: number
}

const deviceModel = DeviceInfo.getDeviceName();
const carrier = DeviceInfo.getCarrier();
const deviceId = DeviceInfo.getUniqueId();
const appVersion = DeviceInfo.getVersion(); 
const buildNumber = DeviceInfo.getBuildNumber();
const systemVersion = DeviceInfo.getSystemVersion();
const platform =  isAndroid ? PlatfromType.ANDROID : PlatfromType.IOS;

const defaultProps = {
  deviceName: deviceModel,
  networkInformation: carrier,
  deviceId: deviceId,
  appVersion: `${appVersion} ${buildNumber}`,
  platform: platform,
  environment: Config.ENV,
  systemVersion: systemVersion,
};

export const amplitudeTrackEvent = (
  event: string,
  userProps?: { userId: string; userType: string },
  eventProperties?: Record<string, any>
) => {
  track(event, {
    ...defaultProps,
    ...userProps,
    ...eventProperties,
  });
};

export const amplitudeTrackRevenue = ({prodId, prodPrice, prodQuantity}: RevenueEventProps)  => {
  const event = new Revenue()
    .setProductId(prodId)
    .setPrice(prodPrice)
    .setQuantity(prodQuantity);
  revenue(event);
};
