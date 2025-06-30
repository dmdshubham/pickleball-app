import {
  Alignment,
  BorderRadius,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Opacity,
  Spacing,
  Width,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyle = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    dropDownMainStyle: {
      height: Spacing.xxxLarge4,
      borderBottomColor: Color.dimGray,
      borderBottomWidth: Opacity.opacity5,
    },
    dropDownContainerStyle: {
      padding: Spacing.medium1,
      backgroundColor: Color.greyDark,
      borderColor: Color.dimGray,
      borderRadius: BorderRadius.medium2,
    },
    items: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      backgroundColor: Color.greyDark,
    },
    listTextStyle: {
      fontSize: FontSizes.fontMedium1,
      color: Color.white,
      paddingVertical: Spacing.small4,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
    },
    selectedTextStyle: {
      fontSize: FontSizes.fontMedium3,
      color: theme.colors.text,
      fontFamily: Fonts.workSansMedium,
    },
    placeHolderTextStyle: {
      fontSize: FontSizes.fontLarge2,
      color: Color.dimGray,
      fontFamily: Fonts.workSansMedium,
    },
    iconStyle: {
      width: Width.width20,
      height: Height.height20,
    },
    errorText: {
      color: Color.lightSalmonPink,
      fontSize: FontSizes.fontSmall2,
      fontFamily: Fonts.sfProRegular,
      marginLeft: Spacing.small3,
    },
    errorViewStyle: {
      flexDirection: FlexDirection.row,
      marginTop: Spacing.medium4,
    },
  });
