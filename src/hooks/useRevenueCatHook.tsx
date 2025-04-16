import { sentryCaptureException } from "@analytics/sentryAnalytics";
import { Offerings } from "../types/paywall";
import { useEffect, useState } from 'react';
import Purchases, {
  CustomerInfo,
  PurchasesOffering,
} from 'react-native-purchases';
import { sentryEvents } from "@analytics/sentryEvents";

export const useRevenueCatHook = () => {
  const [currentOffering, setCurrentOffering] =
    useState<Offerings | null>(null);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo | null>(null);

  const fetchRevCatData = async () => {
    try {
      const offerings = await Purchases.getOfferings();
      const customerInfo = await Purchases.getCustomerInfo();

      setCustomerInfo(customerInfo);
      setCurrentOffering(offerings);
    } catch (e) {
      sentryCaptureException(e, sentryEvents.FETCH_REVENUCAT_DATA);
    }
  };

  useEffect(() => {
    fetchRevCatData();
  }, []);

  useEffect(() => {
    try {
      const customerInfoUpdated = async (purchaserInfo: CustomerInfo) => {
        setCustomerInfo(purchaserInfo);
      };

      Purchases.addCustomerInfoUpdateListener(customerInfoUpdated);
    } catch (e) {
      sentryCaptureException(e, sentryEvents.UPDATE_REVENUCAT_CUSTOMER_INFO);
    }
  }, []);

  return {
    currentOffering,
    customerInfo,
  };
};