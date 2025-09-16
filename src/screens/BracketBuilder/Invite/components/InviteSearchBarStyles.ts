import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderWidth,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createSearchBarStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    searchContainer: {
      paddingHorizontal: Spacing.medium4,
      borderRadius: Spacing.medium2,
      marginHorizontal: Spacing.medium3,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      height: Spacing.xxxLarge3,
      alignItems: Alignment.center,
      marginTop: Spacing.small3,
      marginBottom: Spacing.medium4,
    },
    inputContainer: {
      width: Percentages.percent80,
      justifyContent: Alignment.center,
      height: Height.height30,
    },
    searchInput: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
      paddingVertical: Spacing.xxSmall,
      color: theme.colors.text,
    },
  });