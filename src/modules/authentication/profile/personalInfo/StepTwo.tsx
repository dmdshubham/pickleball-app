import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import Text from '../../../../components/Text';
import {  Labels } from '../../../../constants/labels';
import { Alignment, Color, Percentages, Position, Spacing, Steps } from '../../../../constants/common';
import globalStyles from '../../../../styles/globalStyles';
import TextWrapper from '../../../../components/TextWrapper';
import { SafeAreaView } from 'react-native-safe-area-context';
import OnboardingFooter from '../../../../components/Footer/Onboarding';
import { PEN_EDIT, PROFILE_PIC } from '../../../../assets/images';
import { useNavigation } from '@react-navigation/native';
import { isAndroid } from '../../../../constants/platform';
import Stepper from '../../../../components/Stepper';

const HeightWidth = {
  profilePic: 216,
  editIcon: 40
};

const StepTwo = () => {
  const navigation = useNavigation();

  const handleBack = () => navigation.goBack();
  
  const handleNext = () => {
    //handle next
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={globalStyles.margin50}>
        <Stepper step={Steps.Step2} totalSteps={Steps.Step8}/>
      </View>
      <TextWrapper style={styles.width90}>
        <Text style={globalStyles.primaryText} content={Labels.Put_A_face_To_Your_Name}/>
      </TextWrapper>
      <TextWrapper style={styles.width90}>
        <Text style={globalStyles.subHeading} content={Labels.Step_Two_Subheading} />
      </TextWrapper>
      <View style={styles.profileView}>
        <Image source={PROFILE_PIC}/>
      </View>
      <View style={styles.profileEdit}>
        <Image source={PEN_EDIT}/>
      </View>
      <OnboardingFooter onBackPress={handleBack} onNextPress={handleNext}/>
    </SafeAreaView>
  );
};
export default StepTwo;

const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    padding: Spacing.large3,
    backgroundColor: Color.black,
  },
  footer: {
    marginTop: Spacing.large3,
    alignItems: Alignment.center
  },
  width90: {
    width: Percentages.percent90,
    marginBottom: Spacing.small2
  },
  profileView: {
    marginTop: Spacing.xxxLarge3,
    alignSelf: Alignment.center,
    height: HeightWidth.profilePic,
    width: HeightWidth.profilePic,
    borderRadius: HeightWidth.profilePic / 2,
    backgroundColor: Color.white
  },
  profileEdit: {
    position: Position.absolute,
    top: isAndroid ? 465 : 510,
    right: 115,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: Color.arcticLime,
    width: HeightWidth.editIcon,
    height: HeightWidth.editIcon,
    borderRadius: HeightWidth.editIcon / 2
  },
});
