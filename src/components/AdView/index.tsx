import { WEBVIEW } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { Image, TouchableOpacity, View } from 'react-native';
import { AdViewProps } from './types';
import { Labels } from '@constants/labels';
import { trackAdRevenue } from '@analytics/analytics';
import { NewsAdZoneId, ResizeMode, windowHeight } from '@constants/common';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';
import { commonStyles } from '@styles/globalStyles';
import { styles } from './styles';
import { useEffect, useState } from 'react';
import { getAdvertise } from '@redux/reducers/getAdvertiseSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { Status } from '@enums/ENUM';

const AdView = ({ height, width, imageStyle, adRef, zoneId }: AdViewProps) => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const [imageUrl, setImageUrl] = useState<string>('');
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const checkVisibility = () => {
      if (adRef && adRef.current) {
        const tabHeight = 68;
        adRef.current.measure((x, y, width, height, pageX, pageY) => {
          if (pageY >= 0 && pageY + height <= windowHeight - tabHeight) {
          } else if (
            pageY < windowHeight + tabHeight &&
            pageY + height + tabHeight > 0
          ) {
            fetchAdFirstTime(imageUrl);
          } else {
            // TODO: Stop the time interval for refetch the ad
          }
        });
      }
    };

    // if(!__DEV__){  // TODO: will change condition later
    //   const interval = setInterval(checkVisibility, 3000); // TODO: will use scroll listener
    //   return () => clearInterval(interval);
    // }
  }, [imageUrl]);

  const fetchAdFirstTime = async (adImageUrl: string) => {
    if (!adImageUrl) {
      const response = await dispatch(getAdvertise(zoneId || NewsAdZoneId));
      if (response?.meta?.requestStatus === Status.FULLFILLED) {
        const adDetails = response?.payload?.placements?.placement_1 ?? null;
        if (adDetails?.image_url) {
          setImageUrl(adDetails.image_url);
        }
      }
    }
  };

  const openAdWeb = () => {
    navigate(WEBVIEW, {
      url: url,
      title: Labels.homeFeed.Advertise,
    });
    trackAdRevenue(); // TODO: Need to discuss, what all keys needs to be passed.
  };

  return (
    <View
      style={[
        imageStyle,
        globalStyles.cardStyle,
        globalStyles.fullScreenCardStyle,
        globalStyles.cardBorder,
        styles.container,
      ]}>
      {imageUrl ? (
        <Image
          style={[{ height, width }, imageStyle]}
          source={{ uri: imageUrl }}
          resizeMode={ResizeMode.stretch}
        />
      ) : (
        <Text content={`${Labels.homeFeed.Advertisement}: ${NewsAdZoneId}`} />
      )}
    </View>
  );
};

export default AdView;
