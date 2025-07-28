import { WEBVIEW } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { Image, View } from 'react-native';
import { AdViewProps } from './types';
import { Labels } from '@constants/labels';
import { trackAdRevenue } from '@analytics/analytics';
import { CountInt, ResizeMode, Timeout } from '@constants/common';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';
import { commonStyles } from '@styles/globalStyles';
import { styles } from './styles';
import {
  memo,
  useRef,
  useState,
} from 'react';
import { getAdvertise } from '@redux/reducers/getAdvertiseSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { Status } from '@enums/ENUM';
import InViewport from '@herberthtk/react-native-viewport';
interface AdvertisementInfo {
  image?: any;
  place: number;
  viewableURLCalled: boolean;
  eligibleURLCalled: boolean;
}

const AdView = memo(
  ({ height, width, imageStyle, adRef, zoneId }: AdViewProps) => {
    const { theme } = useTheme();
    const globalStyles = commonStyles(theme);
    const [imageUrl, setImageUrl] = useState<string>('');
    const dispatch = useDispatch<AppDispatch>();
    const [adInfo, setAdInfo] = useState<AdvertisementInfo>({
      place: 0,
      viewableURLCalled: false,
      eligibleURLCalled: false,
    });
    var intervalRef = useRef(null);
    const [focused, setFocused] = useState(false);

    const fetchImage = async () => {
      const response = await dispatch(
        getAdvertise({ zoneId, place: adInfo.place }),
      );
      if (response?.meta?.requestStatus === Status.FULLFILLED) {
        const adDetails = response?.payload?.placements?.placement_1 ?? null;
        if (adDetails?.image_url) {
          setImageUrl(adDetails?.image_url);
          setAdInfo(prevAdInfo => ({
            ...prevAdInfo,
            image: adDetails,
            place: prevAdInfo.place + 1,
            viewableURLCalled: false,
            eligibleURLCalled: false,
          }));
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

    const handleChange = (isVisible: boolean) => {
      setFocused(isVisible);
      if (isVisible && !imageUrl) {
        // Fetch for 1st time
        // fetchImage();  // TODO: API commented till PROD
      } else if (isVisible) {
        // Already fetched Ad, check for refresh_time
        if (adInfo.image && adInfo.image?.refresh_time && !intervalRef) {
          intervalRef = setInterval(() => {
            fetchImage(); 
          }, +adInfo.image.refresh_time * 1000);
        }
      } else {
        // Ad is not visible, clear the interval
        clearInterval(intervalRef);
      }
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
        <InViewport
          threshold={CountInt.count1} // 100% visibility 
          delay={Timeout.timeout100} 
          onChange={handleChange}
          style={[imageStyle, styles.container]}>
          {imageUrl ? (
            <Image
              style={[{ height, width }, imageStyle]}
              source={{ uri: imageUrl }}
              resizeMode={ResizeMode.stretch}
            />
          ) : (
            <Text
              content={`${Labels.homeFeed.Advertisement}: ${focused ? 'focused' : zoneId}`}
            />
          )}
        </InViewport>
      </View>
    );
  },
);

export default AdView;
