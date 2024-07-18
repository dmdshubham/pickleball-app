import React, { useState } from 'react';
import { FlatList } from 'react-native';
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

  const [singles, setSingles] = useState<string | undefined>(undefined);
  const [skinnySingles, setSkinnySingles] = useState<string | undefined>(undefined);
  const [mixedDoubles, setMixedDoubles] = useState<string | undefined>(undefined);
  const rateYourSelfData = [
    { label: Labels.ratings.Singles, ratingStateVal: singles, setStateVal: setSingles },
    { label: Labels.ratings.Skinny_Singles, ratingStateVal: skinnySingles, setStateVal: setSkinnySingles },
    { label: Labels.ratings.Mixed_Doubles, ratingStateVal: mixedDoubles, setStateVal: setMixedDoubles }
  ];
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
      <FlatList
        data={rateYourSelfData}
        renderItem={({ item }) => RenderRateYourSelf(item.label, item.ratingStateVal, item.setStateVal)}
        keyExtractor={({ item, index }) => item+index}
      />
      <OnboardingFooter
        onBackPress={() =>  navigation.goBack()}
        onNextPress={redirectToNextScreen}
      />
    </SafeAreaView>
  );
};
export default StepFive;
