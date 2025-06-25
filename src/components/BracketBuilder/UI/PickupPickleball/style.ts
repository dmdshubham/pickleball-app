import {
  Alignment,
  BorderRadius,
  Color,
  Flex,
  FlexDirection,
  Percentages,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyle = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    cardContainer: {
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.medium4,
      paddingHorizontal: Spacing.large2,
      paddingVertical: Spacing.medium4,
      flexDirection: FlexDirection.row,
    },
    title: {
      marginBottom: Spacing.small4,
    },
    description: {
      lineHeight: Spacing.large2,
      width: Percentages.percent90,
    },
    iconContainer: {
      alignSelf: Alignment.center,
    },
    viewContainer: {
      flex: Flex.flex1,
      paddingHorizontal: Spacing.small4,
    },
  });
