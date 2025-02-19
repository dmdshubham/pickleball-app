import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Button from '../Button';
import TextWrapper from '../TextWrapper';
import {
  Alignment,
  ButtonRole,
  FlexDirection,
  Percentages,
  Position,
  Spacing,
} from '../../constants/common';
import { Buttons } from '../../constants/labels';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { useTheme } from '@styles/theme/ThemeProvider';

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
  const { theme } = useTheme();
  const styles = createStyles(theme);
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
        color={theme.colors.text}
        onPress={onBackPress}
      />
      <TextWrapper style={styles.spacing16} />
      <Button
        width={nextButtonWidth ? nextButtonWidth : Percentages.percent45}
        color={isNextDisable ? '#7F7D84' : theme.colors.textActive}
        disabled={isNextDisable}
        title={nextTitle}
        role={role ? role : ButtonRole.primary}
        onPress={onNextPress}
        style={{ borderColor: '#F1F1F1', borderWidth: 1 }}
      />
    </View>
  );
};

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    btnLogin: {
      position: Position.absolute,
      bottom: Spacing.large4,
      flexDirection: FlexDirection.row,
      justifyContent: 'space-between',
      alignSelf: Alignment.center,
      backgroundColor: theme.colors.background,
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
