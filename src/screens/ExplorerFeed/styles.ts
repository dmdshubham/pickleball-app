import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  Position,
  Dimension,
  BorderRadius,
  Height,
  FontSizes,
  FlexDirection,
  Alignment,
  Percentages,
  BorderWidth,
  Fonts,
  Flex,
} from '../../constants/common';
import { LightTheme } from '@styles/theme/theme';
import { DarkTheme } from '@react-navigation/native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.courtCardBG,
      flexGrow: Flex.flex1,
    },
    headerContainer: {
      paddingHorizontal: Spacing.medium4,

      zIndex: 1,
      gap: Spacing.small4,
      flexDirection: FlexDirection.row,
    },
    tabContainer: {
      paddingHorizontal: Spacing.large3,
    },
    suggestionsContainer: {
      position: Position.absolute,
      left: Dimension.xxxxSmall1,
      right: Dimension.xxxxSmall1,
      borderRadius: BorderRadius.medium2,
      zIndex: 1,
    },
    searchContainer: {
      paddingHorizontal: Spacing.large2,
    },
    currentLocationContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.small4,
    },
    currentLocationText: {
      marginLeft: Spacing.small4,
      fontSize: FontSizes.fontMedium1,
      color: Color.white,
    },
    marginBottom16: {
      marginBottom: -Spacing.medium4,
    },
    marginRight10: {
      marginRight: Spacing.medium1,
    },
    dropdownModalContainer: {
      height: Percentages.hundred,
      backgroundColor: Color.jetBlack,
    },
    itemContainer: {
      backgroundColor: theme.colors.background,
      height: 'auto',
      paddingVertical: Spacing.large2,
      paddingHorizontal: Spacing.medium4,
    },
    headerStyle: {
      height: 'auto',
      padding: Spacing.medium4,
      maxHeight: Height.height80,
      backgroundColor: theme.colors.background,
    },
    toggleBtnContainer: {
      borderWidth: BorderWidth.small1,
      borderColor: Color.arcticLime,
      borderRadius: Spacing.medium2,
      height: Spacing.xxxLarge3,
      width: Spacing.xxxLarge3,
      margin: 'auto',
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    cardItemStyle: {
      fontSize: FontSizes.fontMedium1,
    },
  });
