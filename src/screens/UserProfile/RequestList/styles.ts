import { StyleSheet } from 'react-native';
import {
  Color,
  Flex,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeAreaStyle: {
      backgroundColor: theme.colors.background,
      flexGrow: Flex.flex1,
    },
    searchView: {
      marginHorizontal: Spacing.medium4,
      marginTop: Spacing.medium4,
    },
    marginBottom200: { marginBottom: Spacing.xxSmall },
    contentStyle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Height.height24,
      color: theme.colors.textActive,
    },
    headerStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      color: theme.colors.primary,
      lineHeight: Spacing.large3,
      marginTop: Spacing.medium4,
      marginLeft: Spacing.medium4,
    },
  });
