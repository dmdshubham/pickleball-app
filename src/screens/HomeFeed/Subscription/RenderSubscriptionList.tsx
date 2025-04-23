import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { Alert, View } from 'react-native';
import { styles } from './styles';
import { ButtonRole, SubscriptionType, ToastEnumType, Width } from '@constants/common';
import Button from '@components/Button';
import { RenderSubscriptionListProps } from './types';
import Purchases from 'react-native-purchases';
import { useState } from 'react';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { ShowGlobalToast, Toast } from '@utils/toastProvider';
import { useTranslation } from 'react-i18next';
import { Labels } from '@constants/labels';

const RenderSubscriptionList = ({
  label,
  monthly,
  totalAmt,
  isSubscribed = false,
  isUpgrade = false,
  introPrice,
  onSubscribeSuccess,
}: RenderSubscriptionListProps & { onSubscribeSuccess?: () => void }) => {
  const [purchasing, setPurchasing] = useState(false);
  const { t } = useTranslation();

  const handleSubscribe = async (selectedPackage: string) => {
    try {
      setPurchasing(true);
      const offerings = await Purchases.getOfferings();
      const defaultOffering = offerings.current;

      if (!defaultOffering) {
        ShowGlobalToast("No current offering found.", ToastEnumType.success)
        setPurchasing(false);
        return;
      }

      const monthlyPackage = defaultOffering.monthly;
      const annualPackage = defaultOffering.annual;

      const selected = selectedPackage.toLowerCase();
      const chosenPackage =
        selected === SubscriptionType.YEARLY ? annualPackage : monthlyPackage;

      if (!chosenPackage) {
        ShowGlobalToast("Selected package not available.", ToastEnumType.success)
        setPurchasing(false);
        return;
      }

      const { customerInfo } = await Purchases.purchasePackage(chosenPackage);

      if (onSubscribeSuccess) {
        onSubscribeSuccess(); // this will notify Subscription screen to refetch
      }
      ShowGlobalToast('Labels.myAccount.subscriptionScreen.subscriptionSuccess', ToastEnumType.success);
    } catch (e: any) {
      if (!e.userCancelled) {
        sentryCaptureException(e, sentryEvents.PURCHASE_FAILED);
      }
    }
    finally {
      setPurchasing(false);
    }
  };

  const handleCancelSubscription = async () => {
    try {
      await Purchases.showManageSubscriptions();
      if (onSubscribeSuccess) onSubscribeSuccess(); // this will trigger refresh
    } catch (error: any) {
      sentryCaptureException(error?.message, sentryEvents.CANCEL_SUBSCRIPTION);
    }
  };

  return (
    <View style={[styles.container, globalStyles.marginBottom24]}>
      <View style={styles.priceContainer}>
        <Text content={label} style={styles.weeklyText} />
        {introPrice && <Text content={`${introPrice} ${t('Labels.myAccount.subscriptionScreen.forFirstYear')}`} style={globalStyles.topTabText} />}
        <Text content={totalAmt} style={[styles.secondaryText, introPrice && styles.introPriceText]} />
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
          isSubscribed ? handleCancelSubscription() : handleSubscribe(label)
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
