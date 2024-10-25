import { Adjust, AdjustEvent, AdjustAdRevenue, AdjustAppStoreSubscription } from 'react-native-adjust';

// TODO: this is just common sample functions i have created
// Once we get detailed information about events to collected will modify accordingly

export const trackEvent = (key: string, value: string) => {
  const adjustEvent = new AdjustEvent('pnt3i4apdc74');
  // Add custom parameters for the event
  adjustEvent.addCallbackParameter(key, value);
  Adjust.trackEvent(adjustEvent);
};

export const trackAdRevenue = () => {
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
