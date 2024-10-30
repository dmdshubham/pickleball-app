import BottomView from '@components/BottomView';
import Button from '@components/Button';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import CustomMap from '@components/CustomMap';
import OnboardingFooter from '@components/Footer/Onboarding';
import ProgressView from '@components/ProgressView';
import Slider from '@components/Slider';
import StepHeader from '@components/StepHeader';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Percentages,
  Steps,
} from '@constants/common';
import { Labels } from '@constants/labels';
import { PROFILE_FAV_COURTS } from '@constants/screens';
import { SliderValues } from '@enums/ENUM';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { setCourts } from '@redux/reducers/courtsSlice';
import { getCurrentPosition } from '@utils/commonUtils';
import { goBack, navigate } from '@utils/navUtils';
import React, { useCallback, useEffect, useState } from 'react';
import { AppState, Linking, Platform, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { styles } from './styles';
import { PERMISSIONS, check, openSettings } from 'react-native-permissions';

const ProfileSetLocation = () => {
  const [sliderValue, setSliderValue] = useState(10);
  const [location, setLocation] = useState(null);

  const dispatch = useDispatch();

  const { courtsData, loading, error } = useFetchCourts(sliderValue);

  const checkLocationPermission = useCallback(async () => {
    const locationPermission =
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
        : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
    const permission = await check(locationPermission);
    if (permission === 'granted') {
      await fetchLocation();
    }
  }, []);

  const fetchLocation = useCallback(async () => {
    try {
      const position = await getCurrentPosition();
      setLocation(position);
    } catch (error) {}
  }, []);

  useEffect(() => {
    checkLocationPermission();
  }, []);

  useEffect(() => {
    if (courtsData && courtsData.length > 0) {
      dispatch(setCourts(courtsData));
    }
  }, [courtsData, dispatch]);

  const handleAppStateChange = async nextAppState => {
    if (nextAppState === 'active') {
      await checkLocationPermission();
    }
  };

  useEffect(() => {
    const appStateListener = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );

    return () => {
      appStateListener.remove();
    };
  }, [handleAppStateChange]);

  const handleGoToSetting = () => {
    try {
      if (Platform.OS === 'ios') {
        Linking.openURL('app-settings:');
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
          <View style={styles.accessDeniedTextContainer}>
            <Text
              content={'Labels.onboarding.Location_Denied'}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
            />
            <View style={styles.enableLocationBtnContainer}>
              <Button
                width={Percentages.percent48}
                title={'Labels.onboarding.Enable_Location_Button'}
                role={ButtonRole.transparentContainerYellow}
                color={Color.white}
                onPress={() => handleGoToSetting()}
              />
            </View>
          </View>
        )}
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

        <OnboardingFooter
          onBackPress={() => {
            goBack();
          }}
          onNextPress={() => {
            navigate(PROFILE_FAV_COURTS, {
              radius: sliderValue,
              courts: courtsData,
            });
          }}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default ProfileSetLocation;
