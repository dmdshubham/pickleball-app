import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyle = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    monthSubContainer: {
      flexDirection: FlexDirection.column,
      justifyContent: Alignment.center,
      width: Percentages.hundred,
    },
    dateTextContainer: {
      paddingVertical: Spacing.medium3,
      marginBottom: Spacing.medium1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderShadow,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      borderRadius: BorderRadius.medium2,
      paddingHorizontal: Spacing.large2,
    },
    rowCenter: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    dropDownStyle: {
      height: Spacing.xxxLarge4,
      borderBottomColor: theme.colors.borderShadow,
      borderBottomWidth: BorderWidth.small1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderShadow,
      paddingHorizontal: Spacing.medium2,
      borderRadius: BorderRadius.medium2,
      width: Percentages.percent48,
    },
    placeholderStyle: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
    },
  });
