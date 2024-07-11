import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import Text from '../../../../../components/Text';
import { FontSizes, FontWeight, Fonts, Steps } from '../../../../../constants/common';
import globalStyles from '../../../../../styles/globalStyles';
import TextWrapper from '../../../../../components/TextWrapper';
import { SafeAreaView } from 'react-native-safe-area-context';
import Stepper from '../../../../../components/Stepper';
import CloseButton from '../../../../../components/Button/CloseButton';
import OnboardingFooter from '../../../../../components/Footer/Onboarding';
import CheckMarkButton from '../../../../../components/Button/CheckMarkButton';
import { Buttons, Onboarding } from '../../../../../constants/labels';
import { styles } from './styles';

const StepFour = () => {
  const [activeTooltip, setActiveTooltip] = useState(null);

  const handleQuestionPress = (buttonName) => setActiveTooltip((prev) => (prev === buttonName ? null : buttonName));
    
  //TODO: this is dummy content and need to replace it with actual one
  const dialogContent = 'A form of singles in pickleball that divides the playing court in half.';

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topView}>
        <View style={styles.stepperContainer}>
          <Stepper step={Steps.Step4} totalSteps={Steps.Step8} />
        </View>
        <CloseButton />
      </View>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <Text style={globalStyles.primaryText} content={Onboarding.Step_Four_Heading} />
        <View style = {styles.subcontainer}>
          <Text style={globalStyles.subHeading} content={Onboarding.Step_Four_Subheading} />
        </View>
        <>
          <TextWrapper>
            <Text
              content={Onboarding.Game_Category_Singles}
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
            dialogContent={dialogContent}
            onQuestionPress={() => handleQuestionPress(Buttons.SKINNY_SINGLES)}
          />
          <TextWrapper style={styles.textWrapper}>
            <Text
              content={Onboarding.Game_Category_Doubles}
              fontFamily={Fonts.workSans}
              fontSize={FontSizes.fontMedium1}
              fontWeight={FontWeight.medium}
              style={styles.sectionLabel}
            />
          </TextWrapper>
          <View style={styles.row}>
            <CheckMarkButton
              buttonName={Buttons.MENS}
              style={styles.rowButtons} />
            <CheckMarkButton
              buttonName={Buttons.WOMENS}
              style={styles.rowButtons} />
          </View>
          <CheckMarkButton
            buttonName={Buttons.MIXED_DOUBLES}
            style={styles.singleButton}
            showInfo
            activeTooltip={activeTooltip === Buttons.MIXED_DOUBLES}
            dialogContent={dialogContent}
            onQuestionPress={() => handleQuestionPress(Buttons.MIXED_DOUBLES)}
          />
          <CheckMarkButton
            buttonName={Buttons.CO_ED_DOUBLES}
            style={styles.singleButton}
            showInfo
            activeTooltip={activeTooltip === Buttons.CO_ED_DOUBLES}
            dialogContent={dialogContent}
            onQuestionPress={() => handleQuestionPress(Buttons.CO_ED_DOUBLES)}
          />
          <TextWrapper style={styles.textWrapper}>
            <Text
              content={Onboarding.Game_Category_Other}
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
            dialogContent={dialogContent}
            onQuestionPress={() => handleQuestionPress(Buttons.PRACTICE)}
          />
          <CheckMarkButton
            buttonName={Buttons.DRILLS}
            style={styles.singleButton}
            showInfo
            activeTooltip={activeTooltip === Buttons.DRILLS}
            dialogContent={dialogContent}
            onQuestionPress={() => handleQuestionPress(Buttons.DRILLS)}
          />
        </>
      </ScrollView>
      <OnboardingFooter
        onBackPress={() => { }}
        onNextPress={() => { }}
      />
    </SafeAreaView>
  );
};

export default StepFour;
