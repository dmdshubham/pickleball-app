import {
  BorderRadius,
  Color,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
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
