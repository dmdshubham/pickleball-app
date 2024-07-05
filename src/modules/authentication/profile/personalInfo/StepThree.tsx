import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import Text from '../../../../components/Text';
import { Buttons, Onboarding } from '../../../../constants/labels';
import {
  Alignment, ButtonRole, Color, Dimension, FlexDirection, FontSizes, FontWeight, Fonts, Position,
  Spacing, Steps, percent45, windowWidth
} from '../../../../constants/common';
import globalStyles from '../../../../styles/globalStyles';
import TextWrapper from '../../../../components/TextWrapper';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../../../components/Button';
import DatePicker from '../../../../components/DatePicker';
import Stepper from '../../../../components/Stepper';
import RNCheckBox from '../../../../components/Checkbox';
import CloseButton from '../../../../components/Button/CloseButton';

const StepThree = () => {
  const [age, setAge] = useState(null);

  const handleAgeChange = (calculatedAge) => {
    setAge(calculatedAge);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topView}>
        <View style={styles.stepperContainer}>
          <Stepper step={Steps.Step3} totalSteps={Steps.Step8} />
        </View>
        <CloseButton />
      </View>

      <TextWrapper>
        <Text style={globalStyles.primaryText} content={Onboarding.Step_Three_Heading}></Text>
      </TextWrapper>

      <Text style={globalStyles.subHeading} content={Onboarding.Step_Three_Subheading}></Text>

      <DatePicker onAgeChange={handleAgeChange} />

      <RNCheckBox title={Onboarding.Step_Three_Check} intialState={true} callBack={() => { }} />

      <Text style={styles.ageNote} content={Onboarding.Step_Three_Note}></Text>

      {age !== null && <View style={styles.ageContainer}>
        <Text style={styles.ageNote} content={`${Onboarding.Age} ${age}`}></Text>
      </View>}

      <View style={styles.btnLogin}>
        <Button
          width={percent45}
          title={Buttons.BACK}
          role={ButtonRole.transparentContainerYellow}
          color={Color.white}
          onPress={() => {}} 
        />
        <TextWrapper style={styles.spacing16} />
        <Button
          width={percent45}
          color={Color.chineseBlack}
          title={Buttons.NEXT}
          role={ButtonRole.primary}
          onPress={() => {}}
        />
      </View>
    </SafeAreaView>
  );
};
export default StepThree;

const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    padding: Spacing.large3,
    backgroundColor: Color.black,
  },
  topView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  stepperContainer: {
    width: windowWidth * 0.8,
  },
  btnLogin: {
    position: Position.absolute,
    bottom: Spacing.large4,
    flexDirection: FlexDirection.row,
    justifyContent: 'space-between',
    alignSelf: Alignment.center
  },
  spacing16: {
    marginRight: Spacing.medium4
  },
  ageNote: {
    fontFamily: Fonts.workSans,
    fontSize: FontSizes.fontMedium1,
    fontWeight: FontWeight.medium,
    color: Color.white,
    lineHeight: Spacing.large3,
  },
  ageContainer:{ 
    marginTop: Spacing.medium4, 
    backgroundColor: Color.greyDark, 
    padding: Spacing.medium4, 
    borderRadius: Spacing.medium4, 
    width: Dimension.xxxxLarge2, 
    alignItems: Alignment.center
  }
});
