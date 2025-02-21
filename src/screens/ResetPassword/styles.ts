import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    noNeedToResetTxt: { alignSelf: Alignment.center },
    dividerView: {
      justifyContent: Alignment.space_between,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginBottom: Spacing.large3,
    },
    divider: {
      width: Percentages.percent40,
      backgroundColor: Color.tabUnselected,
    },
    footer: {
      marginTop: Spacing.large3,
      alignSelf: Alignment.center,
      color: theme.colors.linkColor,
      paddingBottom: Spacing.xxxLarge2,
    },
    or: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Spacing.large3,
      color: theme.colors.text,
    },
  });
