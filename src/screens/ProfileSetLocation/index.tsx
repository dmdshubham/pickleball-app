import BottomView from '@components/BottomView';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import CustomMap from '@components/CustomMap';
import OnboardingFooter from '@components/Footer/Onboarding';
import LocationDeniedView from '@components/LocationDeniedView';
import ProgressView from '@components/ProgressView';
import Slider from '@components/Slider';
import StepHeader from '@components/StepHeader';
import Text from '@components/Text';
import { Fonts, FontSizes, Steps, Timeout } from '@constants/common';
import { Labels } from '@constants/labels';
import { isiOS } from '@constants/platform';
import { PROFILE_FAV_COURTS, PROFILE_SET_LOCATION } from '@constants/screens';
import { LocationDeltas, SliderValues } from '@enums/ENUM';
import useLocationPermission from '@hooks/useLocationPermission';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { setCourts } from '@redux/reducers/courtsSlice';
import { getCurrentPosition } from '@utils/commonUtils';
import { goBack, navigate } from '@utils/navUtils';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Linking, View } from 'react-native';
import { openSettings } from 'react-native-permissions';
import { useDispatch } from 'react-redux';
import { createStyles } from './styles';
import {
  OPEN_APP_SETTINGS,
  OPEN_LOCATION_SETTINGS,
} from '@constants/settingConstants';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import MapView from 'react-native-maps';
import globalStyles, { commonStyles } from '@styles/globalStyles';
import DeviceInfo from 'react-native-device-info';
import { AppDispatch } from '@redux/store';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { debounce } from 'lodash';
import { useTheme } from '@styles/theme/ThemeProvider';
interface LocationTypeProps {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

const ProfileSetLocation = () => {
  const [sliderValue, setSliderValue] = useState(SliderValues.DEFAULT);
  const [location, setLocation] = useState<LocationTypeProps>();
  const mapRef = useRef<MapView>(null);
  const { updateUserDetailAPI } = useUpdateUserDetails();

  const dispatch = useDispatch<AppDispatch>();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);
  const { courtsData, loading, error } = useFetchCourts(sliderValue);

  const { hasPermission } = useLocationPermission();
  const userProps = useUserTrackingProps();

  const fetchLocation = useCallback(async () => {
    try {
      const position = await getCurrentPosition();
      setLocation(position);
    } catch (error) {}
  }, []);

  useEffect(() => {
    if (hasPermission) {
      fetchLocation();
    }
  }, [hasPermission]);

  useEffect(() => {
    if (courtsData?.Data && courtsData?.Data.length > 0) {
      dispatch(setCourts(courtsData?.Data));
    }
  }, [courtsData?.Data, dispatch]);

  const handleGoToSetting = async () => {
    try {
      const enabled = await DeviceInfo.isLocationEnabled();
      if (isiOS) {
        if (enabled) {
          Linking.openURL(OPEN_APP_SETTINGS);
        } else {
          Linking.openURL(OPEN_LOCATION_SETTINGS);
        }
      } else {
        if (enabled) {
          openSettings();
        } else {
          Linking.openSettings().catch(() => {});
        }
      }
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GPS_ON_OFF);
    }
  };

  const animateToRegion = {
    latitude: location?.latitude ?? 0,
    longitude: location?.longitude ?? 0,
    latitudeDelta: LocationDeltas.MAX_LATITUDE_DELTA,
    longitudeDelta: LocationDeltas.MAX_LONGITUDE_DELTA,
  };
  const _handleNextPress = () => {
    navigate(PROFILE_FAV_COURTS, {
      radius: sliderValue,
      courts: courtsData?.Data,
    });
    updatePlayerProfile();
    amplitudeTrackEvent(amplitudeEvents.NEXT_CLICK, userProps, {
      screenName: PROFILE_SET_LOCATION,
    });
  };

  const updatePlayerProfile = () => {
    const params = {
      willing_to_travel_miles: Math.round(sliderValue),
      profile_step: Steps.Step5,
    };
    updateUserDetailAPI(params);
  };

  const handleSliderChange = debounce(value => {
    setSliderValue(value);
  }, Timeout.timeoutHalfSec);

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <View style={styles.topViewContainer}>
          <ProgressView step={Steps.Step5} totalSteps={Steps.Step7} />
          <StepHeader heading={'Labels.onboarding.Step_Six_Heading'} />
        </View>
        <View style={globalStyles.flex1}>
          {location ? (
            <CustomMap
              mapRef={mapRef}
              location={location}
              radius={sliderValue}
              courts={courtsData?.Data}
              showBottomSheet={false}
              isFullScreenMap={false}
              resetToMaxZoom={true}
              resetSliderValue={val => setSliderValue(val)}
              onMapReady={() => {
                mapRef.current?.animateToRegion(animateToRegion);
              }}
            />
          ) : (
            <LocationDeniedView
              handleGoToSetting={handleGoToSetting}
              buttonLabel={'Labels.exploreScreen.AllowAccess'}
            />
          )}
        </View>
        <View style={styles.radiusContaier}>
          {location ? (
            <BottomView>
              <View style={styles.bottomTexts}>
                <Text
                  content={'Labels.onboarding.Step_Six_Set_Radius'}
                  fontFamily={Fonts.workSansMedium}
                  fontSize={FontSizes.fontMedium1}
                  color={theme.colors.text}
                />
                <Text
                  content={`${Math.round(sliderValue)} ${Labels.onboarding.Miles}`}
                  fontFamily={Fonts.workSansMedium}
                  fontSize={FontSizes.fontMedium1}
                  color={theme.colors.text}
                />
              </View>
              <Slider
                min={SliderValues.MIN}
                max={SliderValues.MAX}
                sliderValue={sliderValue}
                onValueChange={handleSliderChange}
                initialValue={SliderValues.DEFAULT}
              />
            </BottomView>
          ) : null}
          <OnboardingFooter
            onBackPress={() => {
              goBack();
              amplitudeTrackEvent(amplitudeEvents.BACK_CLICK, userProps, {
                screenName: PROFILE_SET_LOCATION,
              });
            }}
            onNextPress={_handleNextPress}
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default ProfileSetLocation;
