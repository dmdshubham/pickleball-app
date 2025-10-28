import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeAreaStyles: {
      backgroundColor: theme.colors.background,
    },
    parentContainerStyle: {
      flex: Flex.flex1,
      backgroundColor: theme.colors.background,
      paddingHorizontal: Spacing.medium4,
    },
    eventNametext: {
      marginVertical: Spacing.medium4,
    },
    sendInviteCard: {
      borderRadius: BorderRadius.medium4,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.deviderLine,
      padding: Spacing.medium4,
      backgroundColor: theme.colors.cardBackground,
      marginTop: Spacing.medium4,
    },
    descriptionInviteCard: {
      marginTop: Spacing.small4,
    },
    bottomButtonsWrapper: {
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingHorizontal: Spacing.large3,
      height: Dimension.xxxLarge1,
    },
    buttonText: {
      color: theme.colors.buttonText,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
    },
    cancelButtonText: {
      color: theme.colors.text,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
    },
    skipButton: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.primary,
    },
  });
