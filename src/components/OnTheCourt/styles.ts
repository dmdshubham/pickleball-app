import { Alignment, Color, Spacing, BorderRadius } from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    leftIconImg: {
      height: Spacing.large2,
      width: Spacing.large2,
      backgroundColor: theme.colors.primary,
      borderRadius: BorderRadius.large1,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      top: Spacing.spacing7,
    },
  });
