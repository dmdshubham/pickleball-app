import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      padding: Spacing.medium4,
    },
    title: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      // color: theme.colors.text,
      color: Color.black,
    },
    showAll: {
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.workSansMedium,
      color: Color.iris,
      // color: theme.colors.linkColor,
    },
  });
