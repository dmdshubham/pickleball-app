import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { Alert, Linking, View } from 'react-native';
import { styles } from './styles';
import {
  ButtonRole,
  Color,
  Durations,
  SubscriptionType,
  TimeInSeconds,
  Timeout,
  ToastEnumType,
  Width,
} from '@constants/common';
import Button from '@components/Button';
import { RenderSubscriptionListProps } from './types';
import Purchases from 'react-native-purchases';
import { useCallback, useEffect, useRef, useState } from 'react';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { ShowGlobalToast } from '@utils/toastProvider';
import { useTranslation } from 'react-i18next';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';
import { useFocusEffect } from '@react-navigation/native';
import { isAndroid } from '@constants/platform';
import { Links } from '@constants/links';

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
  const [isCheckingExpiry, setIsCheckingExpiry] = useState(false);

  const fetchCustomerInfo = async () => {
    setIsCheckingExpiry(true);
    try {
      await Purchases.syncPurchases();
      const customerInfo = await Purchases.getCustomerInfo();
      const activeEntitlements = Object.values(
        customerInfo?.entitlements?.active || {},
      );

      const entitlement = activeEntitlements?.[0];
      const expirationDate = entitlement?.expirationDate;
      const willRenew = entitlement?.willRenew;

      if (willRenew === false) {
        setHasExpired(true);
      } else {
        setHasExpired(false);
      }
    } catch (e) {
      sentryCaptureException(e, sentryEvents.PURCHASE_FAILED);
    } finally {
      setTimeout(() => setIsCheckingExpiry(false), 2000);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchCustomerInfo();
    }, []),
  );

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
    propProductId?: string,
  ) => {
    if (!selectedPackage) return;

    try {
      setPurchasing(true);

      // Give UI time to show loader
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

      const purchaseResult = await Purchases.purchasePackage(
        selectedPackage,
        upgradeInfo,
      );
      const { customerInfo, productIdentifier } = purchaseResult;

      ShowGlobalToast(
        'Labels.myAccount.subscriptionScreen.subscriptionSuccess',
        ToastEnumType.success,
        Durations.High,
        ToastEnumType.modal,
      );

      if (onSubscribeSuccess) onSubscribeSuccess();
    } catch (e: any) {
      ShowGlobalToast(
        `Something went wrong. Please check ${e}`,
        ToastEnumType.error,
        Durations.High,
        ToastEnumType.modal,
      );
    } finally {
      setPurchasing(false);
    }
  };

  const handleCancelSubscription = async () => {
    try {
      if (isAndroid) {
        await Linking.openURL(Links.PLAY_STORE_SUBSCRIPTION);
      } else {
        await Purchases.showManageSubscriptions();
      }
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
        <Text
          content={totalAmt}
          style={[styles.secondaryText, introPrice && styles.introPriceText]}
        />
        {hasExpired && isSubscribed && (
          <View>
            <Text
              content={
                'Labels.myAccount.subscriptionScreen.subscriptionCancelled'
              }
              style={styles.cancelSub}
            />
          </View>
        )}
      </View>
      
      <Button
        title={
          isSubscribed && !hasExpired
            ? 'Buttons.CANCEL'
            : isUpgrade
              ? 'Labels.myAccount.subscriptionScreen.upgrade'
              : 'Labels.myAccount.subscriptionScreen.subscribe'
        }
        width={Width.width120}
        role={ButtonRole.primarySmallHeight}
        onPress={() =>
          isSubscribed && !hasExpired
            ? handleCancelSubscription()
            : handleSubscribe(packageData, activeProductId)
        }
      />

      {(purchasing || isCheckingExpiry) && (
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
