import { Home_Ad } from '@assets/images';
import { ResizeMode } from '@constants/common';
import { Image } from 'react-native';
import { styles } from './styles';

const HomeAdBanner = () => {
  return (
    <Image
      style={styles.adImg}
      source={Home_Ad}
      resizeMode={ResizeMode.stretch}
    />
  );
};
export default HomeAdBanner;
