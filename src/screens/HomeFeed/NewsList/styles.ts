import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  Height,
  Percentages,
  Spacing,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    listContainer: {
      marginTop: Spacing.medium1,
      gap: Spacing.medium4,
    },
    header: {
      marginHorizontal: Spacing.large3,
      marginBottom: Spacing.small4,
    },
    headerTitle: {
      marginTop: Spacing.medium2,
      marginBottom: Spacing.small3,
    },
    adImg: {
      alignSelf: Alignment.center,
      width: Percentages.percent90,
      height: Height.height56,
      borderRadius: BorderRadius.small4,
    },
    topMargin: {
      marginTop: Spacing.medium4,
    },
    bottomHight: {
      height: Height.height120,
    },
  });
