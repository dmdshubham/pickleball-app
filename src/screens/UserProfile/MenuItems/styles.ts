import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    menuItem: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingVertical: Spacing.medium2,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: theme.colors.locationBorderColor,
    },
    count: {
      color: theme.colors.textActive,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      marginRight: Spacing.small4,
    },
    label: {
      color: theme.colors.userProfileLocationTxt,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Height.height20,
      flex: Flex.flex1,
    },
    settingItem: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingVertical: Spacing.small4,
    },
    menuOptionItem: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginBottom: Spacing.medium4,
    },
    ghostIconContainer: {
      marginRight: Spacing.small4,
    },
    menuOptionIcon: {
      marginRight: Spacing.large3,
    },
    menuOptionlabel: {
      color: theme.colors.textActive,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Height.height20,
      flex: Flex.flex1,
    },
    duprMenuOptionItem: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginVertical: Spacing.small2,
      padding: Spacing.small4,
      borderRadius: BorderRadius.medium2,
      backgroundColor: theme.colors.duprRatingBackground,
    },
    duprCount: {
      color: theme.colors.textActive,
      fontFamily: Fonts.workSansRegular,
      fontSize: FontSizes.fontMedium1,
      width: Spacing.xxxxLarge2,
      textAlign: Alignment.right,
    },
    selfRating: {
      color: theme.colors.primary,
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall4,
    },
  });
