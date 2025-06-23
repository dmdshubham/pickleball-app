import { StyleSheet } from 'react-native';
import { Height, Spacing } from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      marginTop: Spacing.large2,
    },
    bottomHight: {
      height: Height.height120,
    },
  });
