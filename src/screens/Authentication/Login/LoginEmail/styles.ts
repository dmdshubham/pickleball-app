import { StyleSheet } from 'react-native';
import { Spacing, Alignment } from '../../../../constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flexGrow: Spacing.xSmall1,
      padding: Spacing.large3,
      justifyContent: Alignment.flex_end,
    },
    footer: {
      marginTop: Spacing.large3,
      alignItems: Alignment.center,
    },
    spaceStyle: {
      marginTop: Spacing.medium4,
      marginBottom: Spacing.xxSmall,
    },
  });
