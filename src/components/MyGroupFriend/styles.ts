import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
  windowWidth,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    userItem: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.flex_start,
    },
    avatar: {
      width: Height.height40,
      height: Height.height40,
      borderRadius: Height.height20,
      borderWidth: BorderWidth.extraSmall1,
      borderColor: theme.colors.primary,
      marginRight: Spacing.medium2,
    },
    borderLine: {
      flex: Flex.flex1,
    },
    innerView: {
      flex: Flex.flex1,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.flex_start,
      paddingBottom: Spacing.medium1,
      marginBottom: Spacing.medium4,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: Color.dimGray,
    },
    name: {
      color: theme.colors.textActive,
      fontSize: Spacing.medium4,
      fontFamily: Fonts.workSansMedium,
    },
    ratings: {
      color: Color.aquaMarine1,
      fontSize: Spacing.medium3,
      fontFamily: Fonts.interRegular,
      lineHeight: Spacing.large3,
    },
    details: {
      color: theme.colors.textActive,
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.interRegular,
      lineHeight: Height.height20,
    },
    defaultImage: {
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      width: Height.height40,
      height: Height.height40,
      borderRadius: Height.height20,
      borderWidth: BorderWidth.extraSmall1,
      borderColor: theme.colors.primary,
      backgroundColor: Color.lightGrey,
    },
    imageWrapper: {
      borderWidth: BorderWidth.extraSmall1,
      borderColor: Color.white,
      overflow: Overflow.HIDDEN,
      marginRight: Spacing.medium4,
    },
    buttonText: {
      fontFamily: Fonts.workSansMedium,
      color: theme.colors.textActive,
      fontSize: FontSizes.fontMedium1,
    },
    followButtonText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.background,
    },
    followButtonNew: {
      backgroundColor: theme.colors.primary,
      paddingVertical: Spacing.small3,
      borderRadius: BorderRadius.large2,
      alignItems: Alignment.center,
      borderWidth: BorderWidth.small1,
      width: windowWidth * 0.28,
      borderColor: theme.colors.primary,
      justifyContent: Alignment.center,
      paddingHorizontal: Spacing.large1,
    },
    btnColor: { backgroundColor: theme.colors.background },
  });
