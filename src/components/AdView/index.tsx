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
import { useGetAdvertise } from '@redux/hooks/useGetAdvertise';
import { getAdvertise } from '@redux/reducers/getAdvertiseSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { Status } from '@enums/ENUM';

const AdView = ({  height, width, imageStyle, adRef, zoneId }: AdViewProps) => {
  const {theme} = useTheme();
  const globalStyles = commonStyles(theme);
  const {imageUrl, setImageUrl} = useState<string>('');
  // const { getAd } = useGetAdvertise();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const checkVisibility = () => {
      if (adRef && adRef.current) {
        const tabHeight = 68;
        adRef.current.measure((x, y, width, height, pageX, pageY) => {
          console.log(">>pageY + height", pageY, height, pageY+ height, windowHeight)
          if (pageY >= 0 && pageY + height <= windowHeight - tabHeight) {
            console.log('Fully visible');
          } else if (pageY < windowHeight + tabHeight && pageY + height + tabHeight > 0) {
            console.log('Partially visible');
            fetchAdFirstTime();
          } else {
            console.log('Not visible');
          }
        });
      }
    };

    const interval = setInterval(checkVisibility, 1500); // Or use scroll listener
    return () => clearInterval(interval);
  }, []);

  const fetchAdFirstTime = async() => {
    if (!imageUrl) {
      const response = await dispatch(getAdvertise(zoneId|| NewsAdZoneId))
      if (response?.meta?.requestStatus === Status.FULLFILLED) {
        const adDetails = response?.payload?.placements?.placement_1 ?? null;
        if(adDetails) {
          setImageUrl(adDetails.image_url);
          console.log('Ad image URL:', adDetails.image_url);
        }
      }
    }
  }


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
