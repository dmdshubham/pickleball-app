import { presentPaywall  } from '@utils/presentPaywall';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';

type TriggerPaywallOptions = {
  offeringKey?: string;
  onAlreadySubscribed?: () => void;
  onClose?: () => void;
};

export const usePaywall = () => {
  const { currentOffering, customerInfo } = useRevenueCatHook();

  const isSubscribed = (customerInfo?.activeSubscriptions || []).length > 0;

  const triggerPaywall = async ({
    offeringKey,
    onAlreadySubscribed,
    onClose,
  }: TriggerPaywallOptions): Promise<boolean> => {
    if (isSubscribed) {
      onAlreadySubscribed?.();
      return false;
    }

    const didSubscribe = await presentPaywall(currentOffering, offeringKey);

    if (!didSubscribe) {
      onClose?.();
    }

    return didSubscribe;
  };

  return { isSubscribed, triggerPaywall };
};
