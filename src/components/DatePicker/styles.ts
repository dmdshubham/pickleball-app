import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { isAndroid } from '@constants/platform';
import {
  Alignment,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      padding: Spacing.medium1,
      marginTop: Spacing.large3,
      marginBottom: Spacing.large3,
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
      paddingTop: isAndroid ? Spacing.medium4 : Spacing.small4,
    },
  });

const baseViewStyle: ViewStyle = {
  paddingVertical: Spacing.small4,
  borderBottomWidth: BorderWidth.small1,
  borderBottomColor: Color.gray,
  paddingRight: Spacing.xxxLarge3,
};

const baseTextStyle: TextStyle = {
  fontSize: FontSizes.fontLarge2,
  color: Color.white,
  fontFamily: Fonts.workSansMedium,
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
