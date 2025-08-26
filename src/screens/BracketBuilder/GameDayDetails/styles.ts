import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createGameDayInfoStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    safeAreaContainer: {
      backgroundColor: theme.colors.background,
    },
    parentContainer: {
      flex: Flex.flex1,
    },
    headerContainer: {
      backgroundColor: theme.colors.background,
    },
    headerTitleStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      lineHeight: Spacing.large3,
    },
    sectionHeaderStyle: {
      backgroundColor: theme.colors.deviderLine,
      paddingHorizontal: Spacing.medium1,
      height: Dimension.medium4,
      justifyContent: Alignment.center,
    },
    gameDayDateContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium2,
      backgroundColor: theme.colors.background,
      height: Dimension.medium4,
    },
    gameDayDateTextWrapper: {
      flex: Flex.flex1,
    },
    gameDayDateTextIconWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    itemSeparator: {
      height: Spacing.xSmall1,
      width: Percentages.hundred,
      backgroundColor: Color.aquaMarine1,
    },
    gameDayTimeTextStyle: {
      marginRight: Spacing.medium1,
    },
    closeIconBG: {
      height: Height.height32,
      width: Height.height32,
      backgroundColor: theme.colors.primary,
      borderRadius: Height.height32 / BorderRadius.small1,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    statusTextStyle: {
      paddingVertical: Spacing.small4,
      paddingHorizontal: Spacing.medium2,
      borderRadius: BorderRadius.small4,
      width: Dimension.dimension129,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
  });
