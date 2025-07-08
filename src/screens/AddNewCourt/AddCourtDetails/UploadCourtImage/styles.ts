import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  Height,
  Percentages,
  Position,
  Spacing,
  Width,
  windowWidth,
} from '@constants/common';
import { LightTheme } from '@styles/theme/theme';
import { DarkTheme } from '@styles/theme/theme';

export const HeightWidth = {
  imageHeight: Spacing.spacing156,
  imageWidth: windowWidth- Spacing.xxxLarge3,
  editIcon: Spacing.xxLarge3,
};

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flexGrow: Spacing.xSmall1,
    },
    profileView: {
      height: HeightWidth.imageHeight,
      width: HeightWidth.imageWidth,
      borderRadius: Spacing.medium4,
      backgroundColor: theme.colors.background,
    },
    profileEdit: {
      position: Position.absolute,
      bottom: Spacing.small3,
      right: Spacing.small3,
      backgroundColor: theme.colors.primary,
      height:Height.height28,
      width: Width.width28,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      borderRadius: Spacing.xxLarge4,
    },
    imageStyle: {
      height: HeightWidth.imageHeight,
      width: HeightWidth.imageWidth,
      borderRadius: Spacing.medium4,
    },
    profileImageContainer: {
      alignSelf: Alignment.flex_start,
    },
  });
