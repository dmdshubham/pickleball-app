import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import Text from '../../../../../components/Text';
import { ButtonRole, Color, FontSizes, FontWeight, Fonts, Percentages, Steps } from '../../../../../constants/common';
import TextWrapper from '../../../../../components/TextWrapper';
import { SafeAreaView } from 'react-native-safe-area-context';
import OnboardingFooter from '../../../../../components/Footer/Onboarding';
import CheckMarkButton from '../../../../../components/Button/CheckMarkButton';
import { Buttons, Days, Labels } from '../../../../../constants/labels';
import { styles } from './styles';
import ProgressView from '../../components/ProgressView';
import StepHeader from '../../components/StepHeader';
import { useNavigation } from '@react-navigation/native';
import { STEP_FIVE } from '@constants/screens';
import Button from '@components/Button';
import RenderAvailability from './RenderAvailability';

const StepEight = () => {
  const navigation = useNavigation();

  const [activeTooltip, setActiveTooltip] = useState(null);

  const handleQuestionPress = (buttonName) => setActiveTooltip((prev) => (prev === buttonName ? null : buttonName));

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <ProgressView step={Steps.Step4} totalSteps={Steps.Step8} />
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <StepHeader heading={Labels.availability.Availability_Header} subHeading={Labels.availability.Availability_Description} />
        <>
        {RenderAvailability()}
      
          </>
      </ScrollView>
      <View style={styles.footer}>
        <OnboardingFooter
          onBackPress={() => { navigation.goBack(); }}
          onNextPress={() => { navigation.navigate(STEP_FIVE);}}
        />
      </View>
    </View>
  );
};

export default StepEight;
