import { StyleSheet } from 'react-native';
import {
  Color,
  Flex,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Spacing,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeAreaStyle: {
      backgroundColor: theme.colors.background,
      flexGrow: Flex.flex1,
    },
    contentStyle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Height.height24,
      color: theme.colors.text,
    },
    marginBottom100: { marginBottom: Spacing.xxSmall },
    headerStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      color: theme.dark ? Color.white : Color.black,
      lineHeight: Spacing.large3,
      marginTop: Spacing.medium4,
      marginLeft: Spacing.medium4,
    },
    headerTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
    },
    headerContainer: {
      backgroundColor: theme.colors.background,
    },
    horizontalRule: {
      width: Percentages.hundred,
      marginVertical: 0,
    },
    itemSeparator: {
      height: Spacing.xSmall1,
      backgroundColor: theme.colors.deviderLine,
      width: Percentages.hundred,
      marginLeft: Percentages.percent20,
      marginTop: Spacing.medium2,
    },
  });
