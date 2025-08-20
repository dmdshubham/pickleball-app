import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { Alert, Linking, View } from 'react-native';
import { createStyles } from './styles';
import {
  ButtonRole,
  Color,
  CountInt,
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
import React, { useCallback, useRef, useState } from 'react';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { ShowGlobalToast } from '@utils/toastProvider';
import { useTranslation } from 'react-i18next';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';
import { useFocusEffect } from '@react-navigation/native';
import { isAndroid } from '@constants/platform';
import { Links } from '@constants/links';
import { useTheme } from '@styles/theme/ThemeProvider';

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
}: RenderSubscriptionListProps) => {
  const [purchasing, setPurchasing] = useState(false);
  const { t } = useTranslation();
  const [hasExpired, setHasExpired] = useState(false);
  const listenerRef = useRef(null);
  const { customerInfo } = useRevenueCatHook();
  const [isCheckingExpiry, setIsCheckingExpiry] = useState(false);
  const { theme } = useTheme();
  const styles = createStyles(theme);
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

  const checkExpiryStatus = useCallback(async () => {
    try {
      await Purchases.syncPurchases();
      const customerInfo = await Purchases.getCustomerInfo();
      const activeEntitlements = Object.values(
        customerInfo?.entitlements?.active || {},
      );
      const entitlement = activeEntitlements?.[0];
      setHasExpired(entitlement?.willRenew === false || !entitlement?.isActive);
    } catch (e) {
      sentryCaptureException(e, sentryEvents.PURCHASE_FAILED);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      checkExpiryStatus();
      const listener =
        Purchases.addCustomerInfoUpdateListener(checkExpiryStatus);
      return () => Purchases.removeCustomerInfoUpdateListener(listener);
    }, [checkExpiryStatus]),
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
        const customerInfo = await Purchases.getCustomerInfo();
        const activeEntitlements = Object.values(
          customerInfo?.entitlements?.active || {},
        );
        const entitlement = activeEntitlements?.[0];
        const isSandbox = entitlement?.isSandbox;
        if (isSandbox) {
          await Purchases.showManageSubscriptions();
          // Start polling after modal is closed
          setTimeout(() => {
            checkSubscriptionChange(); // start checking
          }, Timeout.timeout2Sec);
        } else {
          const url = Links.APPLE_STORE_SUBSCRIPTION;
          await Linking.openURL(url);
        }
      }
    } catch (error: any) {
      sentryCaptureException(error?.message, sentryEvents.CANCEL_SUBSCRIPTION);
    }
  };

  const checkSubscriptionChange = async () => {
    let attempts = CountInt.count0;
    const maxAttempts = CountInt.count10;

    const interval = setInterval(async () => {
      attempts += CountInt.count1;

      try {
        await Purchases.syncPurchases();
        const customerInfo = await Purchases.getCustomerInfo();
        const activeEntitlements = Object.values(
          customerInfo?.entitlements?.active || {},
        );
        const entitlement = activeEntitlements?.[0];

        const willRenew = entitlement?.willRenew;
        const isActive = entitlement?.isActive;

        if (willRenew === false || !isActive) {
          setHasExpired(true);
          clearInterval(interval);
        }

        if (attempts >= maxAttempts) {
          clearInterval(interval);
        }
      } catch (e) {
        clearInterval(interval);
      }
    }, Timeout.timeout4Sec); // check every 4 seconds
  };

  return (
    <View style={[styles.container, globalStyles.marginBottom24]}>
      <View style={styles.priceContainer}>
        <Text content={label} style={styles.weeklyText} />
        <Text
          content={totalAmt}
          style={[styles.secondaryText, styles.introPriceText]}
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
        {!isSubscribed && (
          <Text content="Free for 6 months" style={styles.firstYearPriceText} />
        )}
      </View>
      {hasExpired && isSubscribed ? null : (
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
          titleStyle={styles.buttonStyles}
        />
      )}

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

export default React.memo(RenderSubscriptionList);
