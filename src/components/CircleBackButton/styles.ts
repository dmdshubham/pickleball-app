import { Alignment, Color, Spacing } from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      borderWidth: Spacing.xSmall1,
      borderColor: Color.arcticLime,
      height: Spacing.xxLarge1,
      width: Spacing.xxLarge1,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      borderRadius: Spacing.large3,
    },
  });
