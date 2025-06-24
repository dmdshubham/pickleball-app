import {
  Alignment,
  BorderRadius,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.emptyListBackground,
      paddingVertical: Spacing.medium4,
      paddingHorizontal: Spacing.large3,
    },
    infoContent: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.small5,
      justifyContent: Alignment.space_between,
    },
    title: {
      fontFamily: Fonts.workSansSemiBold,
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Height.height24,
    },
    message: {
      flex: Flex.flexPoint7,
      fontFamily: Fonts.workSansMedium,
      color: theme.colors.text,
      fontSize: FontSizes.fontSmall2,
      lineHeight: Height.height16,
    },
    button: {
      backgroundColor: theme.colors.primary,
      paddingHorizontal: Spacing.medium2,
      height: Height.height26,
      borderRadius: BorderRadius.medium2,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
    buttonText: {
      fontFamily: Fonts.workSansSemiBold,
      color: theme.colors.buttonTitle,
      fontSize: FontSizes.fontSmall2,
      lineHeight: Height.height20,
    },
  });
