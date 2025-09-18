import {
  Alignment,
  BorderRadius,
  Color,
  CountInt,
  Dimension,
  Height,
  Position,
  Spacing,
  Width,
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
      backgroundColor: theme.colors.locationBg,
      position: Position.relative,
      borderRadius: BorderRadius.large4,
    },
    thumb: {
      width: Dimension.xxSmall1,
      height: Dimension.xxSmall1,
      borderRadius: BorderRadius.large2,
      backgroundColor: theme.colors.linkColor,
      position: Position.absolute,
      top: -Spacing.small3,
    },
    stepMarker: {
      position: Position.absolute,
      width: Width.width1,
      height: Spacing.medium2,
      backgroundColor: theme.colors.borderLine,
      top: -CountInt.count2,
    },
  });
