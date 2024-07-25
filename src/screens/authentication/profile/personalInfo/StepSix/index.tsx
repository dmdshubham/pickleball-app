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
import ProgressView from '../../components/ProgressView';
import StepHeader from '../../components/StepHeader';
import CustomMap from '@components/CustomMap';
import CourtsData  from './courtsData.json'; // TODO: once API ready will remove this and the file
import { LocationDeltas, SliderValues } from '@enums/ENUM';
import { STEP_SEVEN } from '@constants/screens';
import { useNavigation } from '@react-navigation/native';

const StepSix = () => {
  const [sliderValue, setSliderValue] = useState(10);
  const [location, setLocation] = useState(null);
  //const [courts, setCourts] = useState(CourtsData); // TODO: once we have API data need to manage it properly
  const customMapViewRef = useRef(null);
  const navigation = useNavigation();

  useEffect(() => {
    Geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: LocationDeltas.LATITUDE_DELTA,
          longitudeDelta: LocationDeltas.LONGITUDE_DELTA,
        });
      },
      (error) => console.log(error),
      { enableHighAccuracy: true }
    );
  }, []);

  const fetchCourts = (newValue) => {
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
        onNextPress={() => { navigation.navigate(STEP_SEVEN, { radius: sliderValue });}}
        // onBackPress={() => { }}
        // onNextPress={() => navigation.navigate(STEP_SEVEN)}
      />
    </View>
  );
};

export default StepSix;
