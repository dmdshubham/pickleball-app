import React, { useState } from 'react';
import { View } from 'react-native';
import Slider from '@components/Slider';
import Text from '@components/Text';
import { Fonts, FontSizes, FontWeight } from '@constants/common';
import OnboardingFooter from '@components/Footer/Onboarding';
import BottomView from '@components/BottomView';
import { styles } from './styles'
import { Labels } from '@constants/labels';

const StepSix = () => {
  const [sliderValue, setSliderValue] = useState(0);

  const handleSliderChange = (newValue) => setSliderValue(newValue);

  return (
    <View style={styles.container}>
      <BottomView>
        <View style={styles.bottomTexts}>
          <Text
            content={Labels.onboarding.Step_six_set_radius}
            fontFamily={Fonts.workSans}
            fontSize={FontSizes.fontMedium1}
            fontWeight={FontWeight.heavy}
          />
          <Text
            content={`${Math.round(sliderValue)} ${Labels.onboarding.miles}`}
            fontFamily={Fonts.workSans}
            fontSize={FontSizes.fontMedium1}
            fontWeight={FontWeight.normal}
          />
        </View>

        <Slider
          min={0}
          max={100}
          onValueChange={handleSliderChange}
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
