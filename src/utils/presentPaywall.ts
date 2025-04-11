import { isAndroid, isiOS } from "@constants/platform";
import { Offerings } from "../types/paywall";
import Purchases from "react-native-purchases";
import RevenueCatUI, { PAYWALL_RESULT } from "react-native-purchases-ui";
import { PAYWALL_OFFERINGS, Timeout, ToastEnumType } from "@constants/common";
import { ShowGlobalToast } from "./toastProvider";

export async function presentPaywall(
    offerings: Offerings | null,
    param?: string
): Promise<boolean> {
    if (!offerings) {
        ShowGlobalToast('No offering found.', ToastEnumType.info, Timeout.timeout3Sec)
        return false;
    }

    let selectedOffering;

    if (param === PAYWALL_OFFERINGS.ADD_COURT) {
        selectedOffering = offerings.all?.add_court;
    } else {
        selectedOffering = offerings.current;
    }

    if (!selectedOffering) {
        ShowGlobalToast(`No offering found for ${param}`, ToastEnumType.info, Timeout.timeout3Sec)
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
// async function presentPaywallIfNeeded() {
//   // Present paywall for current offering:
//   const paywallResult: PAYWALL_RESULT =
//     await RevenueCatUI.presentPaywallIfNeeded({
//       requiredEntitlementIdentifier: 'pro',
//     });
//   // If you need to present a specific offering:
//   const paywallResult: PAYWALL_RESULT =
//     await RevenueCatUI.presentPaywallIfNeeded({
//       offering: offering, // Optional Offering object obtained through getOfferings
//       requiredEntitlementIdentifier: 'pro',
//     });
// }
