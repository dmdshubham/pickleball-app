import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  Dimension,
  Position,
  Percentages,
  Height,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof DarkTheme | typeof LightTheme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.buttonText,
      flex: Spacing.xSmall1,
      paddingHorizontal: Spacing.small3,
      marginTop: Dimension.xxSmall3,
    },
    setLoc: {
      marginBottom: Spacing.large2,
    },
    bottom80: {
      paddingBottom: Spacing.xxxxLarge3,
    },
    bottomSpace: {
      height: Dimension.dimension120,
      backgroundColor: theme.colors.background,
      position: Position.absolute,
      bottom: Dimension.xxxxSmall1,
      width: Percentages.percent110,
    },
    bottom34: {
      marginBottom: Spacing.xLarge4,
    },
    viewContainer: {
      marginTop: Spacing.large3,
      width: Percentages.hundred,
      height: Height.height1,
      backgroundColor: Color.aquaMarine1,
    },
  });
