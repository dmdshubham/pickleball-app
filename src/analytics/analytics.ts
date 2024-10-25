import { Platform } from 'react-native';
import { Adjust, AdjustEvent, AdjustAdRevenue, AdjustAppStoreSubscription, AdjustConfig } from 'react-native-adjust';
import DeviceInfo from 'react-native-device-info';
import NetInfo from '@react-native-community/netinfo';
import { DEVICE_INFO, NETWORK_INFO, TIMEZONE_INFO } from './events';
import Config from 'react-native-config';
import { isAndroid } from '@constants/platform';
import { AdjustOaid } from 'react-native-adjust-oaid';

// TODO: this is just common sample functions i have created
// Once we get detailed information about events to collected will modify accordingly

export const initializeAdjustSDK = () => {
  /** Adjust.com SDK initialisation */
  const adjustConfig = new AdjustConfig(`${Config.ADJUST_COM_APP_TOKEN}`, AdjustConfig.EnvironmentSandbox);
  adjustConfig.setLogLevel(AdjustConfig.LogLevelDebug);
  if (isAndroid) {
    AdjustOaid.readOaid();
  }
  Adjust.initSdk(adjustConfig);
};

export const trackEvent = (token: string, key: string, value: string) => {
  const adjustEvent = new AdjustEvent(token);
  // Add custom parameters for the event
  adjustEvent.addCallbackParameter(key, value);
  Adjust.trackEvent(adjustEvent);
};

export const trackAdRevenue = () => {
  //todo: this is just example
  const adjustAdRevenue = new AdjustAdRevenue('source');
  adjustAdRevenue.setRevenue(1.0, 'EUR');
  Adjust.trackAdRevenue(adjustAdRevenue);
};

//Adjust device identifier
export const getAdId = () => {
  Adjust.getAdid(adid => {
    return adid;
  });
};

//ID For Advertisers
export const getIdfa = () => {
  Adjust.getIdfa(idfa => {
    return idfa;
  });
};

//Google Play Services Advertising ID
export const getIdfv = () => {
  Adjust.getIdfv(idfv => {
    return idfv;
  });
};

//record App Store and Play Store subscriptions
export const trackSubscription = (price: string, currency: string, transactionId: string) => {
  const subscription = new AdjustAppStoreSubscription(
    price,
    currency,
    transactionId,
  );
  Adjust.trackAppStoreSubscription(subscription);
};

export const sendDeviceInfoEvent = async () => {
  const event = new AdjustEvent(`${Config.ADJUST_COM_DEVICE_INFO_TOKEN}`);
  event.addCallbackParameter(DEVICE_INFO.DEVICE_NAME, await DeviceInfo.getDeviceName());
  event.addCallbackParameter(DEVICE_INFO.PLATFORM, Platform.OS);
  event.addCallbackParameter(DEVICE_INFO.DEVICE_VERSION, DeviceInfo.getVersion());
  event.addCallbackParameter(DEVICE_INFO.SYSTEM_VERSION, DeviceInfo.getSystemVersion());
  event.addCallbackParameter(DEVICE_INFO.DEVICE_ID, await DeviceInfo.getUniqueId());
  event.addCallbackParameter(DEVICE_INFO.DEVICE_COUNTRY, DeviceInfo?.getDeviceCountry() || 'NA');
  Adjust.trackEvent(event);
};

export const sendNetworkInfo = async () => {
  const networkState = await NetInfo.fetch();
  const event = new AdjustEvent(`${Config.ADJUST_COM_NET_INFO_TOKEN}`);
  event.addCallbackParameter(NETWORK_INFO.NETWORK_CARRIER, networkState.details?.carrier || 'N/A');
  Adjust.trackEvent(event);
};

export const sendTimeZoneInfo = () => {
  const event = new AdjustEvent(`${Config.ADJUST_COM_TIMEZONE_INFO_TOKEN}`);
  event.addCallbackParameter(TIMEZONE_INFO.TIMESTAMP, Date.now().toString());
  event.addCallbackParameter(TIMEZONE_INFO.TIMEZONE, Intl.DateTimeFormat().resolvedOptions().timeZone);
  Adjust.trackEvent(event);
};
