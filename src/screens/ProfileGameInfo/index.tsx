import React, { useState } from 'react';
import {
  View,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import { PROFILE_RATING_NAVIGATION } from '@constants/screens';
import Text from '@components/Text';
import { Buttons, Labels } from '@constants/labels';
import { ButtonRole, Fonts, FontSizes, Steps, Color } from '@constants/common';
import OnboardingFooter from '@components/Footer/Onboarding';
import StepHeader from '@components/StepHeader';
import ProgressView from '@components/ProgressView';
import CheckMarkButton from '@components/Button/CheckMarkButton';
import { useGameInfo } from '@redux/hooks/useGameInfo';
import { GameInfoType } from '@enums/ENUM';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import globalStyles from '@styles/globalStyles';

const ProfileGameInfo = () => {
  const navigation = useNavigation();

  const [activeTooltip, setActiveTooltip] = useState(null);
  const { loading, error, gameInfoData, postGameInfo } = useGameInfo();
  const [singlesArray, setSinglesArray] = useState([]);
  const [doublesArray, setDoublesArray] = useState([]);
  const [otherArray, setOtherArray] = useState([]);

  const handleQuestionPress = (buttonName: string) =>
    setActiveTooltip(prev => (prev === buttonName ? null : buttonName));

  const nextButtonAction = async () => {
    const params = {
      Singles: singlesArray,
      Doubles: doublesArray,
      Other: otherArray,
    };
    await postGameInfo(params);
  };

  return (
    <View style={styles.container}>
      <SafeAreaView />
      {loading ? (
        <ActivityIndicatorComponent
          size={'large'}
          color={Color.white}
          style={globalStyles.loadingStyle}
        />
      ) : null}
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
              type={GameInfoType.SINGLES}
              setSinglesArray={setSinglesArray}
              singlesArray={singlesArray}
              setDoublesArray={setDoublesArray}
              doublesArray={doublesArray}
              setOtherArray={setOtherArray}
              otherArray={otherArray}
            />
            <CheckMarkButton
              buttonName={Buttons.WOMENS}
              style={styles.rowButtons}
              type={GameInfoType.SINGLES}
              setSinglesArray={setSinglesArray}
              singlesArray={singlesArray}
              setDoublesArray={setDoublesArray}
              doublesArray={doublesArray}
              setOtherArray={setOtherArray}
              otherArray={otherArray}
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
              type={GameInfoType.DOUBLES}
              setSinglesArray={setSinglesArray}
              singlesArray={singlesArray}
              setDoublesArray={setDoublesArray}
              doublesArray={doublesArray}
              setOtherArray={setOtherArray}
              otherArray={otherArray}
            />
            <CheckMarkButton
              buttonName={Buttons.WOMENS}
              style={styles.rowButtons}
              type={GameInfoType.DOUBLES}
              setSinglesArray={setSinglesArray}
              singlesArray={singlesArray}
              setDoublesArray={setDoublesArray}
              doublesArray={doublesArray}
              setOtherArray={setOtherArray}
              otherArray={otherArray}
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
              type={GameInfoType.DOUBLES}
              setSinglesArray={setSinglesArray}
              singlesArray={singlesArray}
              setDoublesArray={setDoublesArray}
              doublesArray={doublesArray}
              setOtherArray={setOtherArray}
              otherArray={otherArray}
            />
          </View>
          <CheckMarkButton
            buttonName={Buttons.CO_ED_DOUBLES}
            style={styles.singleButton}
            showInfo
            activeTooltip={activeTooltip === Buttons.CO_ED_DOUBLES}
            dialogContent={Labels.onboarding.dialogContent}
            onQuestionPress={() => handleQuestionPress(Buttons.CO_ED_DOUBLES)}
            type={GameInfoType.DOUBLES}
            setSinglesArray={setSinglesArray}
            singlesArray={singlesArray}
            setDoublesArray={setDoublesArray}
            doublesArray={doublesArray}
            setOtherArray={setOtherArray}
            otherArray={otherArray}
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
              type={GameInfoType.OTHER}
              setSinglesArray={setSinglesArray}
              singlesArray={singlesArray}
              setDoublesArray={setDoublesArray}
              doublesArray={doublesArray}
              setOtherArray={setOtherArray}
              otherArray={otherArray}
            />
            <CheckMarkButton
              buttonName={Buttons.DRILLS}
              style={styles.singleButton}
              showInfo
              activeTooltip={activeTooltip === Buttons.DRILLS}
              dialogContent={Labels.onboarding.dialogContent}
              onQuestionPress={() => handleQuestionPress(Buttons.DRILLS)}
              type={GameInfoType.OTHER}
              setSinglesArray={setSinglesArray}
              singlesArray={singlesArray}
              setDoublesArray={setDoublesArray}
              doublesArray={doublesArray}
              setOtherArray={setOtherArray}
              otherArray={otherArray}
            />
          </View>
        </>
      </ScrollView>
      <View style={styles.footerBg}>
        <OnboardingFooter
          role={
            singlesArray.length > 0 ||
            doublesArray.length > 0 ||
            otherArray.length > 0
              ? ButtonRole.primary
              : ButtonRole.default
          }
          onBackPress={() => {
            navigation.goBack();
          }}
          onNextPress={() => {
            if (
              singlesArray.length > 0 ||
              doublesArray.length > 0 ||
              otherArray.length > 0
            ) {
              nextButtonAction();
              if (!loading) {
                navigation.navigate(PROFILE_RATING_NAVIGATION);
              }
            }
          }}
        />
      </View>
    </View>
  );
};

export default ProfileGameInfo;
