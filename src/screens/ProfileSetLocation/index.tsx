import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import Slider from '@components/Slider';
import Text from '@components/Text';
import { Fonts, FontSizes, Steps } from '@constants/common';
import OnboardingFooter from '@components/Footer/Onboarding';
import BottomView from '@components/BottomView';
import { styles } from './styles';
import { Labels } from '@constants/labels';
import Geolocation from '@react-native-community/geolocation';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomMap from '@components/CustomMap';
import CourtsData  from '../../data/courtsData.json'; // TODO: once API ready will remove this and the file
import { LocationDeltas, SliderValues } from '@enums/ENUM';
import { PROFILE_FAV_COURTS } from '@constants/screens';
import { useNavigation } from '@react-navigation/native';
import { getCurrentPosition } from '@utils/commonUtils';
import ProgressView from '@screens/authentication/profile/components/ProgressView';
import StepHeader from '@screens/authentication/profile/components/StepHeader';

const ProfileSetLocation = () => {
  const [sliderValue, setSliderValue] = useState(10);
  const [location, setLocation] = useState(null);
  //const [courts, setCourts] = useState(CourtsData); // TODO: once we have API data need to manage it properly
  const customMapViewRef = useRef(null);
  const navigation = useNavigation();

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

  const fetchCourts = (newValue: number) => {
    setSliderValue(newValue);
    // TODO: fetch courts based on new radius along with location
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
          ref={customMapViewRef}
          location={location}
          radius={sliderValue}
          courts={CourtsData}
          showBottomSheet={false}
        />
      )}
      <BottomView>
        <View style={styles.bottomTexts}>
          <Text
            content={Labels.onboarding.Step_Six_Set_Radius}
            fontFamily={Fonts.workSansBlack}
            fontSize={FontSizes.fontMedium1}
          />
          <Text
            content={`${Math.round(sliderValue)} ${Labels.onboarding.Miles}`}
            fontFamily={Fonts.workSansRegular}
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
        onBackPress={() => { navigation.goBack()}}
        onNextPress={() => { navigation.navigate(PROFILE_FAV_COURTS, { radius: sliderValue });}}
      />
    </View>
  );
};

export default ProfileSetLocation;
