import {
  Alignment,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Length,
  Percentages,
  ResizeMode,
  Spacing,
  windowWidth,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { DimensionValue, StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    card: {
      width: windowWidth / Length.length2 - Spacing.large3,
      backgroundColor: theme.colors.background,
      borderRadius: Spacing.large3,
      overflow: Overflow.HIDDEN,
      marginVertical: Spacing.small4,
      alignSelf: Alignment.center,
    },
    containerView: {
      flex: Flex.flex1,
      paddingHorizontal: Spacing.medium2,
      paddingVertical: Spacing.small4,
    },
    imageView: {
      width: Percentages.hundred as DimensionValue,
      height: Height.height120,
      resizeMode: ResizeMode.contain,
      backgroundColor: Color.white,
      paddingVertical: Spacing.small5,
    },
    logo: {
      flex: Flex.flex1,
      resizeMode: ResizeMode.contain,
    },
    name: {
      fontFamily: Fonts.workSansSemiBold,
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Height.height24,
    },
    infoContainer: {
      marginVertical: Spacing.small5,
    },
    infoItem: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginBottom: Spacing.small5,
    },
    infoText: {
      fontFamily: Fonts.workSansRegular,
      color: theme.colors.text,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Height.height20,
    },
  });
