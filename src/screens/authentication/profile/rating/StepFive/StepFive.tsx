import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Text from '../../../../../components/Text';
import { Labels } from '../../../../../constants/labels';
import OnboardingFooter from '../../../../../components/Footer/Onboarding';
import ProgressView from '../../components/ProgressView';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import TextWrapper from '@components/TextWrapper';
import RenderRateYourSelf from './RateYourSelf';

const StepFive = () => {
  const navigation = useNavigation();

  const [singles, setSingles] = useState();
  const [skinnySingles, setSkinnySingles] = useState();
  const [mixedDoubles, setMixedDoubles] = useState();

  const redirectToNextScreen = () => {
    //navigation code will be added in upcoming PR
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressView />
      <TextWrapper >
        <Text content={Labels.ratings.Rating_Header} style={globalStyles.primaryText}/>
      </TextWrapper>
      <Text content={Labels.ratings.Rate_Yourself} style={[styles.rateYourSelfHeader, styles.marginBottom8]} />
      <Text content={Labels.ratings.Rate_Yourself_Sub_Heading}  style={[globalStyles.secondaryText, styles.marginBottom12]} />
      {RenderRateYourSelf(Labels.ratings.Singles, singles, setSingles)}
      {RenderRateYourSelf(Labels.ratings.Skinny_Singles, skinnySingles, setSkinnySingles)}
      {RenderRateYourSelf(Labels.ratings.Mixed_Doubles, mixedDoubles, setMixedDoubles)}
      <OnboardingFooter
        onBackPress={() =>  navigation.goBack()}
        onNextPress={redirectToNextScreen}
      />
    </SafeAreaView>
  );
};
export default StepFive;
