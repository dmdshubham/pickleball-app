import { StyleSheet } from 'react-native';
import {
  Spacing,
  Dimension,
  Position,
  Percentages,
  Alignment,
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
      height: Spacing.xxxxLarge4,
      backgroundColor: theme.colors.background,
      position: Position.absolute,
      bottom: Dimension.xxxxSmall1,
      width: Percentages.percent108,
      alignSelf: Alignment.center,
    },
    bottom34: {
      marginBottom: Spacing.xLarge4,
    },
  });
