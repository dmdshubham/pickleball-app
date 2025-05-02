import { Home_Ad } from '@assets/images';
import { PAYWALL_OFFERINGS, ResizeMode, ToastEnumType } from '@constants/common';
import { Image, Pressable } from 'react-native';
import { styles } from './styles';
import { usePaywall } from '@hooks/usePaywall';

const HomeAdBanner = () => {
  const { triggerPaywall } = usePaywall();
  const openPaywall = () => {
    triggerPaywall({
      offeringKey: PAYWALL_OFFERINGS.BANNER_ADS,
      onAlreadySubscribed: () => {
        //TODOITEM
      },
    });
  };
  return (
    <Pressable 
      onPress={openPaywall}
    >
    <Image
      style={styles.adImg}
      source={Home_Ad}
      resizeMode={ResizeMode.stretch}
    />
    </Pressable >
  );
};

export default HomeAdBanner;
