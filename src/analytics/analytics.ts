import { Platform } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import NetInfo from '@react-native-community/netinfo';
import { DEVICE_INFO, NETWORK_INFO, TIMEZONE_INFO } from './events';
import Config from 'react-native-config';

// TODO: this is just common sample functions i have created
// Once we get detailed information about events to collected will modify accordingly

export const trackEvent = (token: string, key: string, value: string) => {
  // const adjustEvent = new AdjustEvent(token);
  // // Add custom parameters for the event
  // adjustEvent.addCallbackParameter(key, value);
  // Adjust.trackEvent(adjustEvent);
};

export const trackAdRevenue = () => {
  //todo: this is just example
  // const adjustAdRevenue = new AdjustAdRevenue('source');
  // adjustAdRevenue.setRevenue(1.0, 'EUR');
  // Adjust.trackAdRevenue(adjustAdRevenue);

  // // OR we can do it like below
  // const event = new AdjustEvent('eventtoken');
  // event.setRevenue(15.00, 'USD');
  // event.setTransactionId('trans1');
  // event.addCallbackParameter('subscription_type', 'annual');
  // event.addCallbackParameter('package', 'basic');
  // Adjust.trackEvent(event);
};

//Adjust device identifier
export const getAdId = () => {
  // Adjust.getAdid(adid => {
  //   return adid;
  // });
};

//ID For Advertisers
export const getIdfa = () => {
  // Adjust.getIdfa(idfa => {
  //   return idfa;
  // });
};

//Google Play Services Advertising ID
export const getIdfv = () => {
  // Adjust.getIdfv(idfv => {
  //   return idfv;
  // });
};

//record App Store and Play Store subscriptions
export const trackSubscription = (price: string, currency: string, transactionId: string) => {
  // const subscription = new AdjustAppStoreSubscription(
  //   price,
  //   currency,
  //   transactionId,
  // );
  // Adjust.trackAppStoreSubscription(subscription);
};

export const sendDeviceInfoEvent = async () => {
  // const event = new AdjustEvent(`${Config.ADJUST_COM_DEVICE_INFO_TOKEN}`);
  // event.addCallbackParameter(DEVICE_INFO.DEVICE_NAME, await DeviceInfo.getDeviceName());
  // event.addCallbackParameter(DEVICE_INFO.PLATFORM, Platform.OS);
  // event.addCallbackParameter(DEVICE_INFO.DEVICE_VERSION, DeviceInfo.getVersion());
  // event.addCallbackParameter(DEVICE_INFO.SYSTEM_VERSION, DeviceInfo.getSystemVersion());
  // event.addCallbackParameter(DEVICE_INFO.DEVICE_ID, await DeviceInfo.getUniqueId());
  // event.addCallbackParameter(DEVICE_INFO.DEVICE_COUNTRY, DeviceInfo?.getDeviceCountry() || 'NA');
  // Adjust.trackEvent(event);
};

export const sendNetworkInfo = async () => {
  // const networkState = await NetInfo.fetch();
  // const event = new AdjustEvent(`${Config.ADJUST_COM_NET_INFO_TOKEN}`);
  // event.addCallbackParameter(NETWORK_INFO.NETWORK_CARRIER, networkState.details?.carrier || 'N/A');
  // Adjust.trackEvent(event);
};

export const sendTimeZoneInfo = () => {
  // const event = new AdjustEvent(`${Config.ADJUST_COM_TIMEZONE_INFO_TOKEN}`);
  // event.addCallbackParameter(TIMEZONE_INFO.TIMESTAMP, Date.now().toString());
  // event.addCallbackParameter(TIMEZONE_INFO.TIMEZONE, Intl.DateTimeFormat().resolvedOptions().timeZone);
  // Adjust.trackEvent(event);
};

//Get attributions like Tracker token, Tracker name, Campaign, Adgroup, Creative
export const getAttributions = () => {
  // Adjust.getAttribution((attribution) => {
  //   return attribution;
  // });
};

//this is just example for trackPartnerEvent
export const trackPartnerEvent = () => {
  // const adjustEvent = new AdjustEvent('w788qs');
  // adjustEvent.addPartnerParameter('DUMMY_KEY_1', 'DUMMY_VALUE_1');
  // adjustEvent.addPartnerParameter('DUMMY_KEY_2', 'DUMMY_VALUE_2');
  // Adjust.trackEvent(adjustEvent);
};

//ex: handleDeepLink
const handleDeepLink = (e: object) => {
  // Adjust.processDeeplink(new AdjustDeeplink(e?.url));
};

export const unregisterAdjust = () => {
  // Adjust.componentWillUnmount();
};

