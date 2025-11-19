import {
  Alignment,
  BorderRadius,
  Color,
  Flex,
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

export const createStyles = (theme: typeof DarkTheme | typeof LightTheme) =>
  StyleSheet.create({
    dropDownMainStyle: {
      height: Spacing.xxxLarge4,
      borderBottomColor: Color.dimGray,
      borderBottomWidth: Opacity.opacity5,
    },
    dropDownContainerStyle: {
      paddingVertical: Spacing.medium1,
      backgroundColor: theme.colors.background,
      borderColor: Color.textGray,
      borderRadius: BorderRadius.medium2,
    },
    inputSearchStyle: {
      borderColor: theme.colors.dimGray,
    },
    items: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.background,
      paddingHorizontal: Spacing.medium1,
    },
    listTextStyle: {
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.textActive,
      paddingVertical: Spacing.small4,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
      flex: Flex.flex1,
    },
    selectedTextStyle: {
      fontSize: FontSizes.fontMedium3,
      color: theme.colors.textActive,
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
    separatorView: {
      borderBottomWidth: Height.height1,
      borderBottomColor: theme.colors.scheduleSeparator,
    },
  });
