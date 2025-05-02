import { useEffect, useState } from 'react';
import Purchases from 'react-native-purchases';

type SubscriptionInfo = {
  isActive: boolean;
  isCancelled: boolean;
  expirationDate: string | null;
  unsubscribeDetectedAt: string | null;
};

export const useSubscriptionInfo = (entitlementId: string): {
  loading: boolean;
  error: string | null;
  data: SubscriptionInfo | null;
} => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<SubscriptionInfo | null>(null);

  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const customerInfo = await Purchases.getCustomerInfo();
        const entitlement = customerInfo.entitlements.active[entitlementId];

        if (entitlement) {
          setData({
            isActive: true,
            isCancelled: !!entitlement.unsubscribeDetectedAt,
            expirationDate: entitlement.expirationDate,
            unsubscribeDetectedAt: entitlement.unsubscribeDetectedAt,
          });
        } else {
          setData({
            isActive: false,
            isCancelled: false,
            expirationDate: null,
            unsubscribeDetectedAt: null,
          });
        }
      } catch (err: any) {
        setError(err.message || 'Error fetching subscription info');
      } finally {
        setLoading(false);
      }
    };

    fetchInfo();
  }, [entitlementId]);

  return { loading, error, data };
};
