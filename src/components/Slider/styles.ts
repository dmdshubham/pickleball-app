import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  Height,
  Position,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      height: Height.height30,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    activeTrack: {
      height: Dimension.xxxSmall2,
      backgroundColor: theme.colors.linkColor,
      borderRadius: BorderRadius.large4,
      position: Position.absolute,
      left: Spacing.xxSmall,
      top: Spacing.xxSmall,
    },
    inActiveTrack: {
      height: Dimension.xxxSmall2,
      backgroundColor: Color.greyDark,
      position: Position.relative,
      borderRadius: BorderRadius.large4,
    },
    thumb: {
      width: Dimension.xxSmall4,
      height: Dimension.xxSmall4,
      borderRadius: BorderRadius.large2,
      backgroundColor: theme.colors.linkColor,
      position: Position.absolute,
      top: Spacing.small2,
    },
  });
