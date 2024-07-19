import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import Text from '../../../../../components/Text';
import { FontSizes, FontWeight, Fonts, Steps } from '../../../../../constants/common';
import TextWrapper from '../../../../../components/TextWrapper';
import { SafeAreaView } from 'react-native-safe-area-context';
import OnboardingFooter from '../../../../../components/Footer/Onboarding';
import CheckMarkButton from '../../../../../components/Button/CheckMarkButton';
import { Buttons, Labels } from '../../../../../constants/labels';
import { styles } from './styles';
import ProgressView from '../../components/ProgressView';
import StepHeader from '../../components/StepHeader';
import { useNavigation } from '@react-navigation/native';
import { STEP_FIVE, STEP_FIVE_NAVIGATION } from '@constants/screens';

const StepFour = () => {
  const navigation = useNavigation();

  const [activeTooltip, setActiveTooltip] = useState(null);

  const handleQuestionPress = (buttonName) => setActiveTooltip((prev) => (prev === buttonName ? null : buttonName));

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <ProgressView step={Steps.Step4} totalSteps={Steps.Step8} />
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <StepHeader heading={Labels.onboarding.Step_Four_Heading} subHeading={Labels.onboarding.Step_Four_Subheading} />
        <>
          <TextWrapper>
            <Text
              content={Labels.onboarding.Game_Category_Singles}
              fontFamily={Fonts.workSans}
              fontSize={FontSizes.fontMedium1}
              fontWeight={FontWeight.medium}
              style={styles.sectionLabel}
            />
          </TextWrapper>
          <View style={styles.row}>
            <CheckMarkButton buttonName={Buttons.MENS} style={styles.rowButtons} />
            <CheckMarkButton buttonName={Buttons.WOMENS} style={styles.rowButtons} />
          </View>
          <CheckMarkButton
            buttonName={Buttons.SKINNY_SINGLES}
            style={styles.singleButton}
            showInfo
            activeTooltip={activeTooltip === Buttons.SKINNY_SINGLES}
            dialogContent={Labels.onboarding.dialogContent}
            onQuestionPress={() => handleQuestionPress(Buttons.SKINNY_SINGLES)}
          />
          <TextWrapper style={styles.textWrapper}>
            <Text
              content={Labels.onboarding.Game_Category_Doubles}
              fontFamily={Fonts.workSans}
              fontSize={FontSizes.fontMedium1}
              fontWeight={FontWeight.medium}
              style={styles.sectionLabel}
            />
          </TextWrapper>
          <View style={styles.row}>
            <CheckMarkButton buttonName={Buttons.MENS} style={styles.rowButtons} />
            <CheckMarkButton buttonName={Buttons.WOMENS} style={styles.rowButtons} />
          </View>
          <CheckMarkButton
            buttonName={Buttons.MIXED_DOUBLES}
            style={styles.singleButton}
            showInfo
            activeTooltip={activeTooltip === Buttons.MIXED_DOUBLES}
            dialogContent={Labels.onboarding.dialogContent}
            onQuestionPress={() => handleQuestionPress(Buttons.MIXED_DOUBLES)}
          />
          <CheckMarkButton
            buttonName={Buttons.CO_ED_DOUBLES}
            style={styles.singleButton}
            showInfo
            activeTooltip={activeTooltip === Buttons.CO_ED_DOUBLES}
            dialogContent={Labels.onboarding.dialogContent}
            onQuestionPress={() => handleQuestionPress(Buttons.CO_ED_DOUBLES)}
          />
          <TextWrapper style={styles.textWrapper}>
            <Text
              content={Labels.onboarding.Game_Category_Other}
              fontFamily={Fonts.workSans}
              fontSize={FontSizes.fontMedium1}
              fontWeight={FontWeight.medium}
              style={styles.sectionLabel}
            />
          </TextWrapper>
          <CheckMarkButton
            buttonName={Buttons.PRACTICE}
            style={styles.singleButton}
            showInfo
            activeTooltip={activeTooltip === Buttons.PRACTICE}
            dialogContent={Labels.onboarding.dialogContent}
            onQuestionPress={() => handleQuestionPress(Buttons.PRACTICE)}
          />
          <CheckMarkButton
            buttonName={Buttons.DRILLS}
            style={styles.singleButton}
            showInfo
            activeTooltip={activeTooltip === Buttons.DRILLS}
            dialogContent={Labels.onboarding.dialogContent}
            onQuestionPress={() => handleQuestionPress(Buttons.DRILLS)}
          />
        </>
      </ScrollView>
      <View style={styles.footer}>
        <OnboardingFooter
          onBackPress={() => { navigation.goBack(); }}
          onNextPress={() => { navigation.navigate(STEP_FIVE_NAVIGATION);}}
        />
      </View>
    </View>
  );
};

export default StepFour;
