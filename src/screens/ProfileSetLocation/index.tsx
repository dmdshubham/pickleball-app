import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import Slider from '@components/Slider';
import Text from '@components/Text';
import { Fonts, FontSizes, Steps } from '@constants/common';
import OnboardingFooter from '@components/Footer/Onboarding';
import BottomView from '@components/BottomView';
import { styles } from './styles';
import { Labels } from '@constants/labels';
import CustomMap from '@components/CustomMap';
import { SliderValues } from '@enums/ENUM';
import { PROFILE_FAV_COURTS } from '@constants/screens';
import { useNavigation } from '@react-navigation/native';
import { getCurrentPosition } from '@utils/commonUtils';
import ProgressView from '@components/ProgressView';
import StepHeader from '@components/StepHeader';
import { useDispatch } from 'react-redux';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { setCourts } from '@redux/reducers/courtsSlice';
import { useGetUserRatings } from '@redux/hooks/useGetRatings';
import globalStyles from '@styles/globalStyles';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const ProfileSetLocation = () => {
  const [sliderValue, setSliderValue] = useState(10);
  const [location, setLocation] = useState(null);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { getUserRatings } = useGetUserRatings();

  const { courtsData, loading, error } = useFetchCourts(sliderValue);

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const position = await getCurrentPosition();
        setLocation(position);
      } catch (error) {
        console.log(error);
      }
    };
    getUserRatings();
    fetchLocation();
  }, []);

  useEffect(() => {
    if (courtsData && courtsData.length > 0) {
      dispatch(setCourts(courtsData));
    }
  }, [courtsData, dispatch]);

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <View style={styles.topViewContainer}>
          <ProgressView step={Steps.Step6} totalSteps={Steps.Step8} />
          <StepHeader heading={Labels.onboarding.Step_Six_Heading} />
        </View>
        {location && (
          <CustomMap
            location={location}
            radius={sliderValue}
            courts={courtsData}
            showBottomSheet={false}
          />
        )}
        <BottomView>
          <View style={styles.bottomTexts}>
            <Text
              content={Labels.onboarding.Step_Six_Set_Radius}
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
            navigation.goBack();
          }}
          onNextPress={() => {
            navigation.navigate(PROFILE_FAV_COURTS, {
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
