import { WEBVIEW } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { Image, TouchableOpacity, View } from 'react-native';
import { AdViewProps } from './types';
import { Labels } from '@constants/labels';
import { trackAdRevenue } from '@analytics/analytics';
import { NewsAdZoneId, ResizeMode } from '@constants/common';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';
import { commonStyles } from '@styles/globalStyles';
import { styles } from './styles';

const AdView = ({ url, imageUrl, height, width, imageStyle }: AdViewProps) => {
  const {theme} = useTheme();
  const globalStyles = commonStyles(theme);
  const openAdWeb = () => {
    navigate(WEBVIEW, {
      url: url,
      title: Labels.homeFeed.Advertise,
    });
    trackAdRevenue(); // TODO: Need to discuss, what all keys needs to be passed.
  };
  return (
    <View style={[imageStyle, globalStyles.cardStyle, globalStyles.fullScreenCardStyle, globalStyles.cardBorder, styles.container]} >
      <Text content={`${Labels.homeFeed.Advertisement}: ${NewsAdZoneId}`} />
    </View>
  )
  return (
    <TouchableOpacity
      onPress={openAdWeb}
      disabled={true} // TODO: enable on production
      style={{ height, width }}>
      {imageUrl ? (
        <Image
          style={[{ height, width }, imageStyle]}
          source={{ uri: imageUrl }}
          resizeMode={ResizeMode.stretch}
        />
      ) : null}
    </TouchableOpacity>
  );
};

export default AdView;
