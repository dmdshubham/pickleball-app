import React, { useState } from 'react';
import { View, ScrollView, SafeAreaView } from 'react-native';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import { PROFILE_RATING_NAVIGATION } from '@constants/screens';
import Text from '@components/Text';
import { Buttons, Labels } from '@constants/labels';
import { ButtonRole, Fonts, FontSizes, Steps } from '@constants/common';
import OnboardingFooter from '@components/Footer/Onboarding';
import StepHeader from '@components/StepHeader';
import ProgressView from '@components/ProgressView';
import CheckMarkButton from '@components/Button/CheckMarkButton';

const ProfileGameInfo = () => {
  const navigation = useNavigation();

  const [activeTooltip, setActiveTooltip] = useState(null);

  const handleQuestionPress = (buttonName: string) =>
    setActiveTooltip(prev => (prev === buttonName ? null : buttonName));

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <ProgressView step={Steps.Step4} totalSteps={Steps.Step8} />
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <StepHeader
          heading={Labels.onboarding.Step_Four_Heading}
          subHeading={Labels.onboarding.Step_Four_Subheading}
        />
        <>
          <Text
            content={Labels.onboarding.Game_Category_Singles}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={styles.sectionLabel}
          />
          <View style={styles.row}>
            <CheckMarkButton
              buttonName={Buttons.MENS}
              style={styles.rowButtons}
            />
            <CheckMarkButton
              buttonName={Buttons.WOMENS}
              style={styles.rowButtons}
            />
          </View>
          <View style={styles.marginTopButtons}>
            <CheckMarkButton
              buttonName={Buttons.SKINNY_SINGLES}
              style={styles.singleButton}
              showInfo
              activeTooltip={activeTooltip === Buttons.SKINNY_SINGLES}
              dialogContent={Labels.onboarding.dialogContent}
              onQuestionPress={() =>
                handleQuestionPress(Buttons.SKINNY_SINGLES)
              }
            />
          </View>
          <Text
            content={Labels.onboarding.Game_Category_Doubles}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={styles.sectionLabel}
          />
          <View style={styles.row}>
            <CheckMarkButton
              buttonName={Buttons.MENS}
              style={styles.rowButtons}
            />
            <CheckMarkButton
              buttonName={Buttons.WOMENS}
              style={styles.rowButtons}
            />
          </View>
          <View style={styles.marginTopButtons}>
            <CheckMarkButton
              buttonName={Buttons.MIXED_DOUBLES}
              style={styles.singleButton}
              showInfo
              activeTooltip={activeTooltip === Buttons.MIXED_DOUBLES}
              dialogContent={Labels.onboarding.dialogContent}
              onQuestionPress={() => handleQuestionPress(Buttons.MIXED_DOUBLES)}
            />
          </View>
          <CheckMarkButton
            buttonName={Buttons.CO_ED_DOUBLES}
            style={styles.singleButton}
            showInfo
            activeTooltip={activeTooltip === Buttons.CO_ED_DOUBLES}
            dialogContent={Labels.onboarding.dialogContent}
            onQuestionPress={() => handleQuestionPress(Buttons.CO_ED_DOUBLES)}
          />
          <Text
            content={Labels.onboarding.Game_Category_Other}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={styles.sectionLabel}
          />
          <View style={styles.marginTopButtons}>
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
          </View>
        </>
      </ScrollView>
      <View style={styles.footerBg}>
        <OnboardingFooter
          role={ButtonRole.default}
          onBackPress={() => {
            navigation.goBack();
          }}
          onNextPress={() => {
            navigation.navigate(PROFILE_RATING_NAVIGATION);
          }}
        />
      </View>
    </View>
  );
};

export default ProfileGameInfo;
