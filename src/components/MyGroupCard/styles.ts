import {
  Alignment,
  BorderWidth,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles1 = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    userItem: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginHorizontal: Spacing.medium4,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: theme.dark ? Color.dimGray : Color.lightGrey2,
    },
    avatar: {
      width: Height.height48,
      height: Height.height48,
      borderRadius: Height.height24,
      marginRight: Spacing.medium2,
    },
    borderLine: {
      flex: Flex.flex1,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingVertical: Spacing.medium2,
    },
    name: {
      color: theme.colors.textActive,
      fontSize: Spacing.medium4,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
      flex: Flex.flex1,
      marginRight: Spacing.medium2,
    },
    details: {
      color: Color.aquaMarine1,
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.interRegular,
      lineHeight: Height.height20,
    },
    moreOptions: {
      width: Spacing.xLarge3,
      height: Spacing.xLarge3,
      borderWidth: BorderWidth.small1,
      borderColor: Color.arcticLime,
      borderRadius: Spacing.medium4,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    defaultImage: {
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      width: Height.height48,
      height: Height.height48,
      borderRadius: Height.height24,
      backgroundColor: Color.lightGrey,
    },
    imageWrapper: {
      overflow: Overflow.HIDDEN,
      marginRight: Spacing.small4,
    },
    innnerView: {
      flex: Flex.flex1,
    },
    arrowIcon: {
      marginLeft: Spacing.small4,
    },
  });
