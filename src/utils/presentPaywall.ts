import { isAndroid, isiOS } from '@constants/platform';
import { Offerings } from '../types/paywall';
import Purchases from 'react-native-purchases';
import RevenueCatUI, { PAYWALL_RESULT } from 'react-native-purchases-ui';
import { PAYWALL_OFFERINGS, Timeout, ToastEnumType } from '@constants/common';
import { ShowGlobalToast } from './toastProvider';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

export async function presentPaywall(
  offerings: Offerings | null,
  param?: string,
): Promise<boolean> {
  if (!offerings) {
    ShowGlobalToast(
      'No offering found.',
      ToastEnumType.error,
      Timeout.timeout3Sec,
      ToastEnumType.modal,
    );
    return false;
  }

  let selectedOffering;

  switch (param) {
    case PAYWALL_OFFERINGS.ADD_COURT:
      selectedOffering = offerings?.all?.add_court;
      break;
    case PAYWALL_OFFERINGS.CHAT:
      selectedOffering = offerings.all?.chat;
      break;
    case PAYWALL_OFFERINGS.BANNER_ADS:
      selectedOffering = offerings.all?.banner_ads;
      break;
    case PAYWALL_OFFERINGS.PLAYOFFS:
      selectedOffering = offerings.all?.playoffs;
      break;
    case PAYWALL_OFFERINGS.PRIVATE_PICKUP_GAMES:
      selectedOffering = offerings.all?.private_games;
      break;
    case PAYWALL_OFFERINGS.GHOST_MODE:
      selectedOffering = offerings.all?.ghost_mode;
      break;
    case PAYWALL_OFFERINGS.RECURRING_GAME_DAY:
      selectedOffering = offerings.all?.recurring_game;
      break;
    case PAYWALL_OFFERINGS.PICKUP_GAMES_MIN_PLAYERS:
      selectedOffering = offerings.all?.set_max_players;
      break;
    case PAYWALL_OFFERINGS.SEARCH_DISTANCE:
      selectedOffering = offerings.all?.search_distance;
      break;
    case PAYWALL_OFFERINGS.SHOW_PUBLIC:
      selectedOffering = offerings.all?.show_public;
      break;
    case PAYWALL_OFFERINGS.MORE_PRIVATE_GROUPS:
      selectedOffering = offerings.all?.private_groups;
      break;
    case PAYWALL_OFFERINGS.DEFAULT:
      selectedOffering = offerings.all?.default;
      break;
    default:
      selectedOffering = offerings.current;
      break;
  }

  if (!selectedOffering) {
    ShowGlobalToast(
      `No offering found for ${param}`,
      ToastEnumType.error,
      Timeout.timeout3Sec,
      ToastEnumType.modal,
    );
    return false;
  }

  const paywallResult: PAYWALL_RESULT = await RevenueCatUI.presentPaywall({
    offering: selectedOffering,
  });

  switch (paywallResult) {
    case PAYWALL_RESULT.NOT_PRESENTED:
    case PAYWALL_RESULT.ERROR:
    case PAYWALL_RESULT.CANCELLED:
      return false;
    case PAYWALL_RESULT.PURCHASED:
    case PAYWALL_RESULT.RESTORED:
      return true;
    default:
      return false;
  }
}

//cancel subscription
export const manageSubscriptions = async () => {
  if (isiOS) {
    await Purchases.showManageSubscriptions();
  } else if (isAndroid) {
    // (optional) handle Android separately
  }
};

// TODO: just for refence, will remove it if not required
// export const getActiveEntitlements = async () => {
//     try {
//       const purchaserInfo = await Purchases.getCustomerInfo();
//       const entitlements = purchaserInfo.entitlements.active;

//       const active = Object.values(entitlements);
//       return active.length > 0 ? active : null;
//     } catch (e) {
//       console.error('Error fetching purchaser info:', e);
//       return null;
//     }
//   };

//   export const getAvailablePackages = async () => {
//     try {
//       const offerings = await Purchases.getOfferings();
//       const currentOffering = offerings.current;

//       if (currentOffering) {
//         const packages = currentOffering.availablePackages;
//         return packages;
//       }

//       return [];
//     } catch (e) {
//       console.error('Error fetching offerings:', e);
//       return [];
//     }
//   };

export const getActiveEntitlements = async (): Promise<string[]> => {
  const customerInfo = await Purchases.getCustomerInfo();
  console.log('Active entitlements:', customerInfo);
  return customerInfo.activeSubscriptions ?? [];
};

export const getAvailablePackages = async () => {
  const offerings = await Purchases.getOfferings();
  return offerings?.current?.availablePackages ?? [];
};

// cancel subscription status
export const checkSubscriptionStatus = async () => {
  const customerInfo = await Purchases.getCustomerInfo();
  const entitlement =
    customerInfo.entitlements.active['entitlement_identifier'];
  if (entitlement) {
    const isCancelled = !!entitlement.unsubscribeDetectedAt;
    return isCancelled;
  } else {
    return false;
  }
};

export const handlePurchase = async (
  selectedPackage: Purchases.Package,
  propProductId?: string,
) => {
  if (!selectedPackage) throw new Error('No package selected.');

  try {
    // Wait for a short period to allow the UI to show the loader
    await new Promise(resolve => setTimeout(resolve, Timeout.timeout100));

    let currentProductId = propProductId || (await getCurrentProductId());
    let upgradeInfo;

    if (
      currentProductId &&
      currentProductId !== selectedPackage.product.identifier
    ) {
      upgradeInfo = {
        oldSku: currentProductId,
      };
    }

    // Purchase the package and return the result
    const purchaseResult = await Purchases.purchasePackage(
      selectedPackage,
      upgradeInfo,
    );

    return purchaseResult;
  } catch (e: any) {
    if (e.code === Purchases.PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR) {
      // User canceled the purchase
      // don't treat it as a critical error.
      throw e;
    }
    // For any other error, loging it in the sentry
    sentryCaptureException(e, sentryEvents.PURCHASE_FAILED);
    throw e;
  }
};


export const getCurrentProductId = async (): Promise<string | undefined> => {
  try {
    const customerInfo = await Purchases.getCustomerInfo();
    const activeEntitlements = customerInfo.entitlements.active;
    const firstEntitlement = Object.values(activeEntitlements)?.[0];
    return firstEntitlement?.productIdentifier;
  } catch (e) {
    sentryCaptureException(e, sentryEvents.PURCHASE_FAILED);
    return undefined;
  }
};
