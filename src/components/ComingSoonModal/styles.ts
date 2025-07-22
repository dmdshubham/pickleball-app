import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
  windowWidth,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof DarkTheme | typeof LightTheme) =>
  StyleSheet.create({
    modalContainer: {
      flex: Dimension.xxxxSmall2,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    modalContent: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      padding: Spacing.large2,
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.medium1,
      width: windowWidth * 0.8,
    },
    image: {
      width: 336,
      height: 464,
      marginBottom: Spacing.large2,
    },
    comingSoonText: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      marginBottom: Spacing.medium1,
      color: theme.colors.textActive,
      textAlign: Alignment.left,
      alignSelf: Alignment.flex_start,
    },
    descriptionText: {
      fontSize: FontSizes.fontMedium1,
      marginBottom: Spacing.large2,
      color: theme.colors.textActive,
      fontFamily: Fonts.sfProRegular,
      textAlign: Alignment.left,
      alignSelf: Alignment.flex_start,
    },
    closeButton: {
      width: Percentages.hundred,
    },
  });
