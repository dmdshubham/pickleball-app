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
import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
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
    const hasInitializedRef = useRef(false);
    const [focused, setFocused] = useState(false);
    console.log('>>>Ad rerendered');
    useEffect(() => {
      // if (hasInitializedRef.current) return;
      // hasInitializedRef.current = true;

      const isInViewport = () => {
        return true;
        if (adRef && adRef?.current) {
          console.log('>>>adRef', adRef?.current);
          const tabHeight = 68;
          let isVIsible = false;
          adRef?.current.measure((x, y, width, height, pageX, pageY) => {
            if (pageY >= 0 && pageY + height <= windowHeight - tabHeight) {
              // Ad is fully visible
              isVIsible = true;
            } else if (
              pageY < windowHeight + tabHeight &&
              pageY + height + tabHeight > 0
            ) {
              isVIsible = true;
              // Ad is partially visible
            } else {
              isVIsible = false;
              // Ad is not visible
              // TODO: Stop the time interval for refetch the ad
            }
          });
          console.log('>>>isVIsible', isVIsible);
          return isVIsible;
        }
        // if (!adRef?.current) return false;
        // const rect = adRef?.current?.getBoundingClientRect();
        // console.log(">>>ref rect", rect);
        // return rect.top < windowHeight && rect.bottom > 0;
        return false;
      };

      if (isInViewport()) {
        //  If an image is already loaded and it has a refresh time, set up the refresh interval
        // if (adInfo.image && adInfo.image.refresh_time) {
        //   if (intervalRef.current) return; // Already set
        //   // intervalRef.current = setInterval(async () => {
        //     // Only trigger refresh if the ad element is visible
        //     if (isInViewport()) {
        //       const fetchedSuccessfuly = fetchImage();
        //       console.log(">>>fetchedSuccessfuly", fetchedSuccessfuly);
        //       if (!fetchedSuccessfuly) {
        //         clearInterval(intervalRef?.current);
        //         intervalRef.current = null;
        //       }
        //     }
        //   // }, +adInfo.image.refresh_time * 1000);
        //   return () => clearInterval(intervalRef?.current);
        // } else {
        //   // If no image is yet fetched, fetch it immediately as element is visible
        //   fetchImage();
        // }
      } else {
        // If the element is not yet in the viewport,
        // set up an IntersectionObserver to trigger fetchImage once it becomes visible.
        // const lazyObserver = new IntersectionObserver(
        //   (entries) => {
        //     entries.forEach((entry) => {
        //       if (entry.isIntersecting) {
        //         fetchImage();
        //         lazyObserver.disconnect();
        //       }
        //     });
        //   },
        //   { threshold: 0.1 }
        // );
        // if (adRef.current) {
        //   lazyObserver.observe(adRef.current);
        // }
        // return () => lazyObserver.disconnect();
      }
      // if (adDetails.refresh_time) {
      // refershAdAfterSec(adInfo?.image?.refresh_time ?? 0);
      // }
    }, []);

    useEffect(() => {
      console.log('>>>AdView useEffect imageUrl', imageUrl);
    }, [imageUrl]);

    const fetchImage = async () => {
      const response = await dispatch(
        getAdvertise({ zoneId, place: adInfo.place }),
      );
      if (response?.meta?.requestStatus === Status.FULLFILLED) {
        const adDetails = response?.payload?.placements?.placement_1 ?? null;
        if (adDetails?.image_url) {
          console.log('>>>Ad Details', adDetails.image_url);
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
        console.log('>>>Ad Fetch for 1st time');
        fetchImage();
      } else if (isVisible) {
        // Already fetched Ad, check for refresh_time
        console.log(
          '>>>Ad Already fetched Ad, check for refresh_time',
          adInfo?.image?.refresh_time,
        );
        if (adInfo.image && adInfo.image?.refresh_time && !intervalRef) {
          intervalRef = setInterval(() => {
            fetchImage();
          }, +adInfo.image.refresh_time * 1000);
        }
      } else {
        // Ad is not visible, clear the interval
        console.log('>>> Ad is not visible, clear the interval', adInfo?.image);
        clearInterval(intervalRef);
      }
    };

    const backgroundColor = focused ? 'red' : '#ccc';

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
          threshold={1} // This component will be considered visible if it is 70% visible (Default is 1 that means 100%)
          delay={100} // This component will check if it is visible every 200ms (default is 1000ms or 1 second) )
          onChange={handleChange}
          style={[imageStyle, styles.container, { backgroundColor }]}>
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
