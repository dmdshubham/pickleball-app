import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { isAndroid } from '@constants/platform';
import {
  Alignment,
  BorderWidth,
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
    container: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      paddingVertical: Spacing.medium1,
    },
    subContainer: {
      flexDirection: FlexDirection.column,
      justifyContent: Alignment.center,
      alignSelf: Alignment.stretch,
    },
    textStyle: {
      marginBottom: Spacing.small3,
      color: theme.colors.text,
    },
    iconContainer: {
      paddingTop: Spacing.medium3,
      paddingRight: Spacing.medium2,
    },
  });

const baseViewStyle: ViewStyle = {
  padding: Spacing.small4,
  borderWidth: BorderWidth.small1,
  borderColor: Color.gray,
  paddingRight: Percentages.percent20,
  borderRadius: Spacing.medium2,
  height: Spacing.xxxLarge3,
};

const baseTextStyle: TextStyle = {
  fontSize: FontSizes.fontMedium1,
  color: Color.white,
  fontFamily: Fonts.interRegular,
};

export const pickerStyle = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    inputIOS: {
      ...baseViewStyle,
      ...baseTextStyle,
      color: theme.colors.text,
    },
    inputAndroid: {
      ...baseViewStyle,
      ...baseTextStyle,
    },
    placeholder: { color: Color.cadetGrey },
  });
