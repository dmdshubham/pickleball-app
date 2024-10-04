import { WEBVIEW } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { Image, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { AdViewProps } from './types';

const AdView = ({ url, imageUrl, height, width, imageStyle }: AdViewProps) => {
  return (
    <TouchableOpacity
      onPress={() =>
        navigate(WEBVIEW, {
          url: url,
        })
      }
      style={[styles.adMargin, { height, width }]}>
      <Image 
        style={[{ height, width }, imageStyle]}
        source={{ uri: imageUrl }} 
      />
    </TouchableOpacity>
  );
};

export default AdView;
