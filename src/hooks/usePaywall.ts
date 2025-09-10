import { presentPaywall } from '@utils/presentPaywall';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

interface TriggerPaywallOptions {
  offeringKey?: string;
  onAlreadySubscribed?: () => void;
  onClose?: () => void;
}

export const usePaywall = () => {
  const { currentOffering, customerInfo } = useRevenueCatHook();
  const { userData } = useSelector(
    (state: RootState) => state.reducer?.getUserDetails,
  );

  const hasUnlimitedAccess =
    !!userData?.role_permissions?.GAME_MAKER_UNLIMITED_ACCESS ||
    !!userData?.role_permissions?.GAME_MAKER_ADMIN;

  const isSubscribed =
    (customerInfo?.activeSubscriptions || []).length > 0 || hasUnlimitedAccess;
  const isPaywallReady = !!currentOffering;

  const triggerPaywall = async ({
    offeringKey,
    onAlreadySubscribed,
    onClose,
  }: TriggerPaywallOptions): Promise<boolean> => {
    if (!isPaywallReady) {
      return false;
    }

    if (isSubscribed) {
      // wen user is already subscribed
      onAlreadySubscribed?.();
      return true;
    }

    const didSubscribe = await presentPaywall(currentOffering, offeringKey);
    if (didSubscribe) {
      //this is wen the user just subscribed, call the callback.
      onAlreadySubscribed?.();
    } else {
      // closed the paywall, call onClose.
      onClose?.();
    }

    return didSubscribe;
  };

  return { isSubscribed, triggerPaywall, isPaywallReady };
};