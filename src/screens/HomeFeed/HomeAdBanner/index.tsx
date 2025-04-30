import { Home_Ad } from '@assets/images';
import { PAYWALL_OFFERINGS, ResizeMode } from '@constants/common';
import { Image, Pressable } from 'react-native';
import { styles } from './styles';
import { presentPaywall } from '@utils/presentPaywall';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';

const HomeAdBanner = () => {
  const { currentOffering } = useRevenueCatHook(); 

  // TODO: just for the testing purpose trigger the paywall
  // time being commenting out and actual functionality will add lateron
  const openPaywall = async () => await presentPaywall(currentOffering, PAYWALL_OFFERINGS.BANNER_ADS)
  
  return (
    <Pressable 
      //onPress={openPaywall}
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
