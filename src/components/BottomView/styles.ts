import {
  Alignment,
  BorderRadius,
  Color,
  Flex,
  Fonts,
  FontSizes,
  Length,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    navContainer: {
      flex: Flex.flex1,
      backgroundColor: theme.colors.background,
    },
    developmentContainer: {
      backgroundColor: Color.gameStatusRed,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      paddingVertical: Length.length5,
      marginBottom: Spacing.medium1,
    },
    developmentText: {
      fontFamily: Fonts.interSemiBold,
      fontSize: FontSizes.fontSmall2,
      color: Color.white,
    },
    container: {
      position: Position.absolute,
      bottom: Spacing.xxSmall,
      width: Percentages.hundred,
      paddingHorizontal: Spacing.large3,
      backgroundColor: theme.colors.background,
      borderTopLeftRadius: BorderRadius.large4,
      borderTopRightRadius: BorderRadius.large4,
    },
  });
