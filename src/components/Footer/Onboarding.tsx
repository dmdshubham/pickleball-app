import React from 'react';
import { View, StyleSheet } from 'react-native';
import Button from '../Button';
import TextWrapper from '../TextWrapper';
import { Alignment, ButtonRole, Color, FlexDirection, Percentages, Position, Spacing, percent45 } from '../../constants/common';
import { Buttons } from '../../constants/labels';

interface OnboardingFooterProps {
    onBackPress: () => void,
    onNextPress: () => void,
    backTitle?: string,
    nextTitle?: string,
    backButtonWidth?: string
    nextButtonWidth?: string
    role?: ButtonRole
}

const OnboardingFooter = ({
  onBackPress,
  onNextPress,
  backButtonWidth,
  nextButtonWidth,
  backTitle = Buttons.BACK,
  nextTitle = Buttons.NEXT,
  role 
}: OnboardingFooterProps) => {
  return (
    <View style={styles.btnLogin}>
      <Button
        width={backButtonWidth? backButtonWidth : Percentages.percent45}
        title={backTitle}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        onPress={onBackPress}
      />
      <TextWrapper style={styles.spacing16} />
      <Button
        width={nextButtonWidth? nextButtonWidth: Percentages.percent45}
        color={Color.chineseBlack}
        title={nextTitle}
        role={role? role : ButtonRole.primary}
        onPress={onNextPress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  btnLogin: {
    position: Position.absolute,
    bottom: Spacing.large4,
    flexDirection: FlexDirection.row,
    justifyContent: 'space-between',
    alignSelf: Alignment.center,
    backgroundColor: Color.black,
  },
  spacing16: {
    height: Spacing.medium4,
  },
});

export default OnboardingFooter;
