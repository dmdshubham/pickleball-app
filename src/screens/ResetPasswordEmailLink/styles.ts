import { Alignment, Color, Fonts, FontSizes, Spacing } from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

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
      paddingBottom: Spacing.large3,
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
      fontFamily: Fonts.sfProRegular,
      fontSize: FontSizes.fontSmall2,
      color: theme.colors.linkColor,
    },
    emailExample: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium3,
      color: theme.colors.text,
      lineHeight: Spacing.large3,
    },
  });
