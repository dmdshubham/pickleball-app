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
    divider: {
      height: Spacing.xSmall1,
      backgroundColor: Color.textLight,
      marginVertical: Spacing.small4,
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
    organizerRow: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.small4,
    },
    avatar: {
      width: Height.height24,
      height: Height.height24,
      borderRadius: BorderRadius.medium2,
      marginRight: Spacing.small4,
    },
    avatarPlaceholder: {
      width: Height.height24,
      height: Height.height24,
      borderRadius: BorderRadius.medium2,
      backgroundColor: Color.silverSand,
      marginRight: Spacing.small4,
    },
    organizerName: {
      fontSize: FontSizes.fontSmall4,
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
  });
  