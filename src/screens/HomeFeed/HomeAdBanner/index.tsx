import { Home_Ad } from '@assets/images';
import { PAYWALL_OFFERINGS, ResizeMode, ToastEnumType } from '@constants/common';
import { Image, Pressable } from 'react-native';
import { styles } from './styles';
import { presentPaywall } from '@utils/presentPaywall';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';
import { ShowGlobalToast } from '@utils/toastProvider';
import { useSubscriptionInfo } from '@hooks/useSubscriptionInfo';

const HomeAdBanner = () => {
  const { currentOffering, customerInfo } = useRevenueCatHook(); 

  // Extract active subscriptions
  const activeSubscriptions = customerInfo?.activeSubscriptions || [];

  // If user has any active subscription, disable paywall trigger
  const isSubscribed = activeSubscriptions.length > 0;

  const openPaywall = async () => {
    if (!isSubscribed) {
      await presentPaywall(currentOffering, PAYWALL_OFFERINGS.BANNER_ADS);
    } else {
      ShowGlobalToast("You are already subscribed", ToastEnumType.success)
    }
  };

  return (
    <Pressable onPress={openPaywall}>
      <Image
        style={styles.adImg}
        source={Home_Ad}
        resizeMode={ResizeMode.stretch}
      />
    </Pressable>
  );
};

export default HomeAdBanner;
