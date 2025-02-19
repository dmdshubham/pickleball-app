import { StyleSheet } from 'react-native';
import {
  Spacing,
  Alignment,
  Fonts,
  FontSizes,
  Color,
} from '../../../../constants/common';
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
      marginTop: Spacing.large3,
      marginBottom: Spacing.xxSmall,
    },
    contentSpace: {
      marginTop: Spacing.small4,
      marginBottom: Spacing.xxSmall,
    },
    doThisLater: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium3,
      color: theme.colors.linkColor,
    },
  });
