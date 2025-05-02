import { presentPaywall  } from '@utils/presentPaywall';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';

type TriggerPaywallOptions = {
  offeringKey?: string;
  onAlreadySubscribed?: () => void;
};

export const usePaywall = () => {
  const { currentOffering, customerInfo } = useRevenueCatHook();

  const isSubscribed = (customerInfo?.activeSubscriptions || []).length > 0;

  const triggerPaywall = async ({
    offeringKey,
    onAlreadySubscribed,
  }: TriggerPaywallOptions): Promise<boolean> => {
    if (isSubscribed) {
      onAlreadySubscribed?.();
      return false;
    }

    return await presentPaywall(currentOffering, offeringKey);
  };

  return { isSubscribed, triggerPaywall };
};
