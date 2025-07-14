import {
  Alignment,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Opacity,
  Spacing,
  Thickness,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      height: Dimension.xLarge1,
      flexDirection: FlexDirection.row,
      backgroundColor: theme.colors.headerBackground,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium2,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: theme.colors.deviderLine,
    },
    headerTxt: {
      color: Color.arcticLime,
    },
    flex1: {
      flex: Spacing.xSmall1,
    },
    disabledRight: {
      opacity: Opacity.opacity5,
    },
    leftImage: {
      borderWidth: Thickness.small2,
      borderColor: theme.colors.primary,
      height: Spacing.xLarge4,
      width: Spacing.xLarge4,
      borderRadius: Spacing.xLarge4 / Spacing.small1,
      marginRight: Spacing.small4,
    },
    statusBarColor: {
      backgroundColor: theme.colors.headerBackground,
    },
  });
