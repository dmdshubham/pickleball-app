import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { Alert, Linking, View } from 'react-native';
import { styles } from './styles';
import { ButtonRole, SubscriptionType, ToastEnumType, Width } from '@constants/common';
import Button from '@components/Button';
import { RenderSubscriptionListProps } from './types';
import Purchases from 'react-native-purchases';
import { useEffect, useRef, useState } from 'react';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { ShowGlobalToast, Toast } from '@utils/toastProvider';
import { useTranslation } from 'react-i18next';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';

const RenderSubscriptionList = ({
  label,
  monthly,
  totalAmt,
  isSubscribed = false,
  isUpgrade = false,
  introPrice,
  onSubscribeSuccess,
  packageData,
  activeProductId,
}: RenderSubscriptionListProps & { onSubscribeSuccess?: () => void }) => {
  const [purchasing, setPurchasing] = useState(false);
  const { t } = useTranslation();
  const [hasExpired, setHasExpired] = useState(false);
  const listenerRef = useRef(null);
  const { customerInfo } = useRevenueCatHook();
  console.log("customerInfo ",customerInfo )

  console.log("customerInfo?.managementURL ",customerInfo?.managementURL )


  useEffect(() => {
    // Adding the listener
    listenerRef.current = Purchases.addCustomerInfoUpdateListener((customerInfo) => {
      const entitlement = Object.values(customerInfo.entitlements.active)[0];
      const expirationDate = entitlement?.expirationDate;
      console.log("customerInfo", customerInfo)
      console.log("expirationDate", expirationDate)

      if (expirationDate && new Date(expirationDate) < new Date()) {
        setHasExpired(true);
      } else {
        setHasExpired(false);
      }
    });

    // Cleanup listener when the component unmounts
    return () => {
      if (listenerRef.current) {
        listenerRef.current(); // This removes the listener
      }
    };
  }, []);

  const getCurrentProductId = async (): Promise<string | undefined> => {
    try {
      const customerInfo = await Purchases.getCustomerInfo();
      const activeEntitlements = customerInfo.entitlements.active;
      const firstEntitlement = Object.values(activeEntitlements)?.[0];
      return firstEntitlement?.productIdentifier;
    } catch (e) {
      sentryCaptureException(e, sentryEvents.GET_CUSTOMER_INFO_FAILED);
      return undefined;
    }
  };

  const handleSubscribe = async (
    selectedPackage: Purchases.Package | undefined,
    propProductId?: string
  ) => {
    console.log("handleSubscribe called with:", propProductId, selectedPackage?.product.identifier);
    if (!selectedPackage) return;

    try {
      setPurchasing(true);

      // Get productId from props or fallback to dynamic fetch
      let currentProductId = propProductId;
      if (!currentProductId) {
        currentProductId = await getCurrentProductId();
      }

      let upgradeInfo;
      if (currentProductId && currentProductId !== selectedPackage.product.identifier) {
        upgradeInfo = {
          oldSku: currentProductId,
        };
      }

      await Purchases.purchasePackage(selectedPackage, upgradeInfo);

      ShowGlobalToast('Labels.myAccount.subscriptionScreen.subscriptionSuccess', ToastEnumType.success);
      if (onSubscribeSuccess) onSubscribeSuccess();

    } catch (e: any) {
      if (!e.userCancelled) {
        sentryCaptureException(e, sentryEvents.PURCHASE_FAILED);
      }
    } finally {
      setPurchasing(false);
    }
  };

  const handleCancelSubscription = async () => {
    try {
      // await Purchases.showManageSubscriptions();
  
      // // Small delay to let the user finish the cancellation process
      // setTimeout(async () => {
      //   const customerInfo = await Purchases.getCustomerInfo();
      //   const activeEntitlements = Object.values(customerInfo.entitlements.active);
  
      //   if (activeEntitlements.length === 0) {
      //     ShowGlobalToast('Subscription has been cancelled.', ToastEnumType.info);
      //     if (onSubscribeSuccess) onSubscribeSuccess(); // to refresh UI
      //   } else {
      //     ShowGlobalToast('Subscription is still active.', ToastEnumType.info);
      //   }
      // }, 3000);
      Linking.openURL(customerInfo?.managementURL ?? '');
    } catch (error: any) {
      sentryCaptureException(error?.message, sentryEvents.CANCEL_SUBSCRIPTION);
    }
  };
  

  return (
    <View style={[styles.container, globalStyles.marginBottom24]}>
      <View style={styles.priceContainer}>
        <Text content={label} style={styles.weeklyText} />
        {introPrice && (
          <Text
            content={`${introPrice} ${t('Labels.myAccount.subscriptionScreen.forFirstYear')}`}
            style={globalStyles.topTabText}
          />
        )}
        <Text content={totalAmt} style={[styles.secondaryText, introPrice && styles.introPriceText]} />
        {hasExpired && (
  <View style={styles.labelContainer}>
    <Text content={'Subscription Cancelled'} style={{color:'#FFF', fontSize:12}} />
  </View>
)}
      </View>

      <Button
        title={
          isSubscribed
            ? 'Buttons.CANCEL'
            : isUpgrade
              ? 'Labels.myAccount.subscriptionScreen.upgrade'
              : 'Labels.myAccount.subscriptionScreen.subscribe'
        }
        width={Width.width120}
        role={ButtonRole.primarySmallHeight}
        onPress={() =>
          isSubscribed
            ? handleCancelSubscription()
            : handleSubscribe(packageData, activeProductId)
        }
      />

      {purchasing && (
        <View style={styles.loader}>
          <ActivityIndicatorComponent visible={true} />
        </View>
      )}

      {isSubscribed && (
        <View style={styles.labelContainer}>
          <Text content={'Buttons.ACTIVE'} style={styles.activeText} />
        </View>
      )}
    </View>
  );
};

export default RenderSubscriptionList;
