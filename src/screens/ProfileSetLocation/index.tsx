import BottomView from '@components/BottomView';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import CustomMap from '@components/CustomMap';
import OnboardingFooter from '@components/Footer/Onboarding';
import LocationDeniedView from '@components/LocationDeniedView';
import ProgressView from '@components/ProgressView';
import Slider from '@components/Slider';
import StepHeader from '@components/StepHeader';
import Text from '@components/Text';
import { Fonts, FontSizes, Steps } from '@constants/common';
import { Labels } from '@constants/labels';
import { isiOS } from '@constants/platform';
import { PROFILE_FAV_COURTS, PROFILE_SET_LOCATION } from '@constants/screens';
import { SliderValues } from '@enums/ENUM';
import useLocationPermission from '@hooks/useLocationPermission';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { setCourts } from '@redux/reducers/courtsSlice';
import { getCurrentPosition } from '@utils/commonUtils';
import { goBack, navigate } from '@utils/navUtils';
import React, { useCallback, useEffect, useState } from 'react';
import { Linking, View } from 'react-native';
import { openSettings } from 'react-native-permissions';
import { useDispatch } from 'react-redux';
import { styles } from './styles';
import { OPEN_APP_SETTINGS } from '@constants/settingConstants';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const ProfileSetLocation = () => {
  const [sliderValue, setSliderValue] = useState(10);
  const [location, setLocation] = useState(null);

  const dispatch = useDispatch();

  const { courtsData, loading, error } = useFetchCourts(sliderValue);

  const hasPermission = useLocationPermission();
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
    if (courtsData && courtsData.length > 0) {
      dispatch(setCourts(courtsData));
    }
  }, [courtsData, dispatch]);

  const handleGoToSetting = () => {
    try {
      if (isiOS) {
        Linking.openURL(OPEN_APP_SETTINGS);
      } else {
        openSettings();
      }
    } catch (error) {}
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <View style={styles.topViewContainer}>
          <ProgressView step={Steps.Step6} totalSteps={Steps.Step8} />
          <StepHeader heading={'Labels.onboarding.Step_Six_Heading'} />
        </View>
        {location ? (
          <CustomMap
            location={location}
            radius={sliderValue}
            courts={courtsData}
            showBottomSheet={false}
          />
        ) : (
          <LocationDeniedView
            handleGoToSetting={handleGoToSetting}
            buttonLabel={'Labels.onboarding.Enable_Location_Button'}
          />
        )}
        {location ? (
          <BottomView>
            <View style={styles.bottomTexts}>
              <Text
                content={'Labels.onboarding.Step_Six_Set_Radius'}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontMedium1}
              />
              <Text
                content={`${Math.round(sliderValue)} ${Labels.onboarding.Miles}`}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontMedium1}
              />
            </View>

            <Slider
              min={SliderValues.MIN}
              max={SliderValues.MAX}
              value={sliderValue}
              onValueChange={setSliderValue}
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
          onNextPress={() => {
            navigate(PROFILE_FAV_COURTS, {
              radius: sliderValue,
              courts: courtsData,
            });
            amplitudeTrackEvent(amplitudeEvents.NEXT_CLICK, userProps, {
              screenName: PROFILE_SET_LOCATION,
            });
          }}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default ProfileSetLocation;
