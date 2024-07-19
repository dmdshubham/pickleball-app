import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import Slider from '@components/Slider';
import Text from '@components/Text';
import { Fonts, FontSizes, FontWeight, Steps } from '@constants/common';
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

const StepSix = () => {
  const [sliderValue, setSliderValue] = useState(10);
  const [location, setLocation] = useState(null);
  //const [courts, setCourts] = useState(CourtsData); // TODO: once we have API data need to manage it properly
  const customMapViewRef = useRef(null);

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
            fontFamily={Fonts.workSans}
            fontSize={FontSizes.fontMedium1}
            fontWeight={FontWeight.heavy}
          />
          <Text
            content={`${Math.round(sliderValue)} ${Labels.onboarding.Miles}`}
            fontFamily={Fonts.workSans}
            fontSize={FontSizes.fontMedium1}
            fontWeight={FontWeight.normal}
          />
        </View>

        <Slider
          min={SliderValues.MIN}
          max={SliderValues.MAX}
          onValueChange={fetchCourts}
        />
      </BottomView>

      <OnboardingFooter
        onBackPress={() => { }}
        onNextPress={() => { }}
      />
    </View>
  );
};

export default StepSix;
