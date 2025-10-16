import {
  Alignment,
  BorderRadius,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Position,
  Spacing,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    outerContainer: {
      marginBottom: Spacing.large3,
      marginHorizontal: Spacing.medium4,
      alignItems: Alignment.center,
    },
    container: {
      flexDirection: FlexDirection.row,
      borderRadius: BorderRadius.large2,
      overflow: Overflow.HIDDEN,
      padding: Spacing.small2,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      height: Height.height40,
      backgroundColor: theme.colors.locationBg,
    },
    slider: {
      position: Position.absolute,
      top: Spacing.small2,
      bottom: Spacing.small2,
      left: Spacing.small2,
      borderRadius: BorderRadius.medium4,
    },
    option: {
      flex: Flex.flex1,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
    label: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Height.height20,
      color: theme.colors.text,
    },
  });
