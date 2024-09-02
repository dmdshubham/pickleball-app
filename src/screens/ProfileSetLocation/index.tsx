import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import Slider from '@components/Slider';
import Text from '@components/Text';
import { Fonts, FontSizes, Steps } from '@constants/common';
import OnboardingFooter from '@components/Footer/Onboarding';
import BottomView from '@components/BottomView';
import { styles } from './styles';
import { Labels } from '@constants/labels';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomMap from '@components/CustomMap';
import { SliderValues } from '@enums/ENUM';
import { PROFILE_FAV_COURTS } from '@constants/screens';
import { useNavigation } from '@react-navigation/native';
import { getCurrentPosition } from '@utils/commonUtils';
import ProgressView from '@components/ProgressView';
import StepHeader from '@components/StepHeader';
import { useDispatch } from 'react-redux';
import { useLocation } from '@hooks/useLocation';
import { getData } from '@apis/Config/commonRequests';
import { setCourts } from '@redux/reducers/courtsSlice';

const ProfileSetLocation = () => {
  const [sliderValue, setSliderValue] = useState(10);
  const [location, setLocation] = useState(null);
  const [courts, setCourtsData] = useState([]);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { locality, lat, long, city, county } = useLocation();

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const position = await getCurrentPosition();
        setLocation(position);
      } catch (error) {
        console.log(error);
      }
    };
    fetchLocation();
  }, []);

  const fetchCourts = async (newValue: number) => {
    setSliderValue(newValue);
    // TODO: fetch courts based on new radius along with location
    const url = `https://dev-api.pbgo.io/v1/locations/search?q=${county}&centre_at_lat=${lat}&centre_at_long=${long}&radius_in_meters=10000&fiter_by=city`;
    const courtsdata = await getData(url);
    setCourtsData(courtsdata);
    dispatch(setCourts(courtsdata));
  };

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <View style={styles.topViewContainer}>
        <ProgressView step={Steps.Step6} totalSteps={Steps.Step8} />
        <StepHeader heading={Labels.onboarding.Step_Six_Heading} />
      </View>
      {location && (
        <CustomMap
          location={location}
          radius={sliderValue}
          courts={courts}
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
          onValueChange={fetchCourts}
        />
      </BottomView>

      <OnboardingFooter
        onBackPress={() => {
          navigation.goBack();
        }}
        onNextPress={() => {
          navigation.navigate(PROFILE_FAV_COURTS, { radius: sliderValue });
        }}
      />
    </View>
  );
};

export default ProfileSetLocation;
