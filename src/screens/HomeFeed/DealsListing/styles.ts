import { StyleSheet } from 'react-native';
import { Spacing } from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    flatlistStyle: {
      gap: Spacing.medium4,
      paddingBottom:Spacing.spacing100
    },
    header: {
      marginHorizontal: Spacing.large3,
      marginBottom: Spacing.small4,
    },
    headerTitle: {
      marginTop: Spacing.medium2,
      marginBottom: Spacing.small3,
    },
    footerHeight: {
      height: Spacing.xLarge4,
    },
  });
