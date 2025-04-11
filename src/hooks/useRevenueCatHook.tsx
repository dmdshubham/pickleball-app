import { Offerings } from "../types/paywall";
import { useEffect, useState } from 'react';
import Purchases, {
  CustomerInfo,
  PurchasesOffering,
} from 'react-native-purchases';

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
      console.log(e);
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
      console.log(e);
    }
  }, []);

  return {
    currentOffering,
    customerInfo,
  };
};