import React, { useState } from 'react';
import { View } from 'react-native';
import Text from '../../../../../components/Text';
import { Labels } from '../../../../../constants/labels';
import { SafeAreaView } from 'react-native-safe-area-context';
import DatePicker from '../../../../../components/DatePicker';
import RNCheckBox from '../../../../../components/Checkbox';
import OnboardingFooter from '../../../../../components/Footer/Onboarding';
import ProgressView from '../../components/ProgressView';
import StepHeader from '../../components/StepHeader';
import { useNavigation } from '@react-navigation/native';
import { PROFILE_GAME_INFO } from '../../../../../constants/screens';
import { styles } from './styles';
import { Steps } from '@constants/common';

const StepThree = () => {
  const navigation = useNavigation();

  const [age, setAge] = useState(null);

  const handleAgeChange = (calculatedAge) => {
    setAge(calculatedAge);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressView step={Steps.Step3} totalSteps={Steps.Step8}/>

      <StepHeader heading={Labels.onboarding.Step_Three_Heading} subHeading={Labels.onboarding.Step_Three_Subheading}/>

      <DatePicker onAgeChange={handleAgeChange} />

      <RNCheckBox title={Labels.onboarding.Step_Three_Check} intialState={true} callBack={() => { }} />

      <Text style={styles.ageNote} content={Labels.onboarding.Step_Three_Note} />

      {age !== null && <View style={styles.ageContainer}>
        <Text style={styles.ageNote} content={`${Labels.onboarding.Age} ${age}`} />
      </View>}

      <OnboardingFooter
        onBackPress={() => { navigation.goBack();}}
        onNextPress={() => { navigation.navigate(PROFILE_GAME_INFO); }}
      />
    </SafeAreaView>
  );
};
export default StepThree;
