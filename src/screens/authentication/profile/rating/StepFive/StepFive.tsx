import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Text from '../../../../../components/Text';
import { Labels } from '../../../../../constants/labels';
import OnboardingFooter from '../../../../../components/Footer/Onboarding';
import ProgressView from '../../components/ProgressView';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import TextWrapper from '@components/TextWrapper';
import { ArrowDown, ArrowUp } from '@assets/images';
import RenderRange from './RenderRange';
import { RatingRange, Steps } from '@constants/common';
import RenderRateYourSelf from './RenderRateYourSelf';

const ratingRange = [
  {label: Labels.ratings.Novice, range: RatingRange.noive, note: Labels.ratings.Novice_Note, isSelect: false},
  {label: Labels.ratings.Intermediate, range: RatingRange.intermediate, note: Labels.ratings.Intermediate_Note, isSelect: false},
  {label: Labels.ratings.Advanced, range: RatingRange.advanced, note: Labels.ratings.Advanced_Note, isSelect: false},
  {label: Labels.ratings.Expert, range: RatingRange.expert, note: Labels.ratings.Expert_Note, isSelect: false},
  {label: Labels.ratings.Pro, range: RatingRange.pro, note: Labels.ratings.Pro_Note, isSelect: false},
];
const StepFive = () => {
  const navigation = useNavigation();

  const [singles, setSingles] = useState<string | undefined>(undefined);
  const [skinnySingles, setSkinnySingles] = useState<string | undefined>(undefined);
  const [mixedDoubles, setMixedDoubles] = useState<string | undefined>(undefined);
  const [isRatingInfoVisible, setIsRatingInfoVisible] = useState<boolean>(false);
  const [ratingRangeData, setRatingRangeData] = useState([...ratingRange]);
  
  const rateYourSelfData = [
    { label: Labels.ratings.Singles, ratingStateVal: singles, setStateVal: setSingles },
    { label: Labels.ratings.Skinny_Singles, ratingStateVal: skinnySingles, setStateVal: setSkinnySingles },
    { label: Labels.ratings.Mixed_Doubles, ratingStateVal: mixedDoubles, setStateVal: setMixedDoubles }
  ];

  const redirectToNextScreen = () => {
    //navigation code will be added in upcoming PR
  };

  const onSelect = (label) => {
    ratingRange.forEach(item => {
      if(item.label === label) {
        item.isSelect = !item.isSelect;
      } else {
        item.isSelect = false;
      }
    });
    setRatingRangeData([...ratingRange]);
    console.log(ratingRange);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressView step={Steps.Step5} totalSteps={Steps.Step8} />
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <TextWrapper >
          <Text content={Labels.ratings.Rating_Header} style={globalStyles.primaryText}/>
        </TextWrapper>
        <Text content={Labels.ratings.Rate_Yourself} style={[styles.rateYourSelfHeader, styles.marginBottom8]} />
        <Text content={Labels.ratings.Rate_Yourself_Sub_Heading}  style={[globalStyles.secondaryText, styles.marginBottom12]} />
        {rateYourSelfData.map(item => RenderRateYourSelf(item.label, item.ratingStateVal, item.setStateVal))}
        <View style={[styles.rateYourSelfContainer, styles.marginTop32, styles.marginBottom8]}>
          <Text content={Labels.ratings.What_Rating_Am_I} style={globalStyles.header2} />
          <TouchableOpacity onPress={() => setIsRatingInfoVisible(!isRatingInfoVisible)}>
            {isRatingInfoVisible ?
              <ArrowDown /> : <ArrowUp />
            }
          </TouchableOpacity>
        </View>
        {isRatingInfoVisible ? ratingRangeData.map(item => RenderRange(item.label, item.range, item.note, onSelect, item.isSelect)) : null}
      </ScrollView>
      <View style={[globalStyles.footer, styles.bottomSpace]}>
        <OnboardingFooter
          onBackPress={() => navigation.goBack()}
          onNextPress={redirectToNextScreen}
        />
      </View>
    </SafeAreaView>
  );
};
export default StepFive;
