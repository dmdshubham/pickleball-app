import { WEBVIEW } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { Image, TouchableOpacity } from 'react-native';
import { AdViewProps } from './types';
import { Labels } from '@constants/labels';
import { trackAdRevenue } from '@analytics/analytics';
import { ResizeMode } from '@constants/common';

const AdView = ({ url, imageUrl, height, width, imageStyle }: AdViewProps) => {
  const openAdWeb = () => {
    navigate(WEBVIEW, {
      url: url,
      title: Labels.homeFeed.Advertise,
    });
    trackAdRevenue(); // TODO: Need to discuss, what all keys needs to be passed.
  };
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
