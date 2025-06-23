import { DarkTheme, LightTheme } from "@styles/theme/theme";
import {
  Alignment,
  BorderRadius,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { StyleSheet } from "react-native";

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.medium2,
      padding: Spacing.medium4,
    },
    title: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium
    },
    dateTime: {
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.workSansRegular,
      color: theme.colors.text,
    },
    rating: {
      fontSize: FontSizes.fontSmall4,
      marginTop: Spacing.small2,
    },

    locationRow: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.small4,
    },
    pin: {
      marginRight: Spacing.small2,
    },
    location: {
      fontSize: FontSizes.fontSmall4,
    },
    playerCountContainer: {
      flexDirection: FlexDirection.row,
      flex: Spacing.xSmall1,
      alignItems: Alignment.center,
    },
    playerCount: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
      color: theme.colors.primary,
      marginRight: Spacing.small2,
    },
    playingStatus: {
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.interRegular,
      color: theme.colors.text,
    },
    rowContainer: {
      flexDirection: FlexDirection.row,
    },
    smallMarginTop: {
      marginTop: Spacing.small2,
    },
  });
  