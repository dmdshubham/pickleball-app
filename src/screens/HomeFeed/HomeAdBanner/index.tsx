import { Home_Ad } from '@assets/images';
import { PAYWALL_OFFERINGS, ResizeMode, ToastEnumType } from '@constants/common';
import { Image, Pressable } from 'react-native';
import { styles } from './styles';
import { usePaywall } from '@hooks/usePaywall';

const HomeAdBanner = () => {
  return (
    <Pressable 
      //onPress={openAdButlerAd} //TODO: redirect this one to adbuteler add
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
