import React, { useState } from 'react';
import { View, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Text from '../../../../../components/Text';
import { Labels, Placeholders } from '../../../../../constants/labels';
import OnboardingFooter from '../../../../../components/Footer/Onboarding';
import ProgressView from '../../components/ProgressView';
import { STEP_FOUR } from '../../../../../constants/screens';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import TextWrapper from '@components/TextWrapper';
import { Color, InputMode, Length } from '@constants/common';

const StepSix = () => {
  const navigation = useNavigation();

  const [singles, setSingles] = useState();
  const [skinnySingles, setSkinnySingles] = useState();
  const [mixedDoubles, setMixedDoubles] = useState();

  const onChangeText = (value: string, setValue) => {
    const regex = /^\d{0,1}(\.\d{0,1})?$/;
    if (regex.test(value) || value === '') {
      const numericValue = parseFloat(value);

      if (numericValue > 5.5) {
        setValue('5+');
      } else {
        setValue(value);
      }
    } else {
    }
  };

  const renderRateYourSelf = (label: string, value: string | undefined, setvalue: { (value: React.SetStateAction<undefined>): void; (value: React.SetStateAction<undefined>): void; (value: React.SetStateAction<undefined>): void; }) => {
    return (
      <View style={styles.rateYourSelfContainer}>
        <Text content={label} style={[styles.rateYourSelfHeader, styles.marginVertical12]} />
        <TextInput
          value={value}
          onChangeText={(value) => onChangeText(value, setvalue)}
          placeholder={Placeholders.RATINGS}
          inputMode={InputMode.decimal}
          maxLength={Length.length5}
          placeholderTextColor={Color.dimGray}
          style = {styles.ratingsView}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressView />
      <TextWrapper >
        <Text content={Labels.ratings.Rating_Header} style={globalStyles.primaryText}/>
      </TextWrapper>
      <Text content={Labels.ratings.Rate_Yourself} style={[styles.rateYourSelfHeader, styles.marginBottom8]} />
      <Text content={Labels.ratings.Rate_Yourself_Sub_Heading}  style={[globalStyles.secondaryText, styles.marginBottom12]} />
      {renderRateYourSelf(Labels.ratings.Singles, singles, setSingles)}
      {renderRateYourSelf(Labels.ratings.Skinny_Singles, skinnySingles, setSkinnySingles)}
      {renderRateYourSelf(Labels.ratings.Mixed_Doubles, mixedDoubles, setMixedDoubles)}

      <OnboardingFooter
        onBackPress={() => { navigation.goBack();}}
        onNextPress={() => { navigation.navigate(STEP_FOUR); }}
      />
    </SafeAreaView>
  );
};
export default StepSix;
