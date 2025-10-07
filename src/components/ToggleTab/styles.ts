import {
  Alignment,
  BorderRadius,
  Flex,
  FlexDirection,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    typeToggle: {
      flexDirection: FlexDirection.row,
      backgroundColor: theme.colors.locationBg,
      borderRadius: BorderRadius.large5,
      padding: Spacing.small5,
      alignItems: Alignment.center,
      marginVertical: Spacing.medium2,
    },
    option: {
      flex: Flex.flex1,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      paddingVertical: Spacing.small4,
      borderRadius: BorderRadius.large5,
    },
    selectedOption: {
      backgroundColor: theme.colors.scheduleTitle,
    },
    text: {
      color: theme.colors.scheduleTitle,
    },
    selectedText: {
      color: theme.colors.background,
    },
  });
