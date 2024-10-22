import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Button from '../Button';
import TextWrapper from '../TextWrapper';
import {
  Alignment,
  ButtonRole,
  Color,
  FlexDirection,
  Percentages,
  Position,
  Spacing,
} from '../../constants/common';
import { Buttons } from '../../constants/labels';

interface OnboardingFooterProps {
  onBackPress: () => void;
  onNextPress: () => void;
  backTitle?: string;
  nextTitle?: string;
  backButtonWidth?: string;
  nextButtonWidth?: string;
  role?: ButtonRole;
  coverFullWidth?: boolean;
  isNextDisable?: boolean;
  style?: ViewStyle;
}

const OnboardingFooter = ({
  onBackPress,
  onNextPress,
  backButtonWidth,
  nextButtonWidth,
  backTitle = 'Buttons.BACK',
  nextTitle = 'Buttons.NEXT',
  role,
  coverFullWidth,
  isNextDisable = false,
  style,
}: OnboardingFooterProps) => {
  return (
    <View
      style={[
        styles.btnLogin,
        coverFullWidth ? styles.coverFullWidthStyle : null,
        style,
      ]}>
      <Button
        width={backButtonWidth ? backButtonWidth : Percentages.percent45}
        title={backTitle}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        onPress={onBackPress}
      />
      <TextWrapper style={styles.spacing16} />
      <Button
        width={nextButtonWidth ? nextButtonWidth : Percentages.percent45}
        color={Color.chineseBlack}
        disabled={isNextDisable}
        title={nextTitle}
        role={role ? role : ButtonRole.primary}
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
  coverFullWidthStyle: {
    width: Percentages.hundred,
    paddingVertical: Spacing.large2,
    bottom: Spacing.xxSmall,
  },
});

export default OnboardingFooter;
