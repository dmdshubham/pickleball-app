import {
  BorderRadius,
  BorderWidth,
  Color,
  Fonts,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyle = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    inputTxt: {
      paddingRight: Spacing.xxLarge3,
      fontSize: Spacing.medium4,
      fontFamily: Fonts.sfProBold,
      lineHeight: Spacing.large3,
      color: theme.colors.textActive,
    },
    containerStyle: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderShadow,
      borderRadius: BorderRadius.medium2,
      paddingHorizontal: Spacing.medium2,
      height: Spacing.xxLarge3,
    },
    borderWidth0: { borderWidth: BorderWidth.extraSmall },
  });
