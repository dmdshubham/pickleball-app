import { getDropdownHeight } from '@apis/Utils/utils';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { DarkTheme } from '@react-navigation/native';
import { LightTheme } from '@styles/theme/theme';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    textInputContainer: {
      borderWidth: Height.height1,
      borderColor: theme.colors.borderLine,
      borderRadius: Spacing.medium2,
      paddingLeft: Spacing.medium1,
      height: Dimension.medium3,
      alignItems: Alignment.center,
    },
    textInput: {
      flex: Dimension.xxxxSmall2,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
      paddingLeft: Spacing.xxSmall,
      marginBottom: Spacing.xxSmall,
      backgroundColor: Color.transparent,
      color: theme.colors.text,
    },
    listView: {
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.medium1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.border,
      marginTop: Spacing.medium1,
      paddingHorizontal: Spacing.medium1,
      overflow: 'hidden',
      maxHeight: getDropdownHeight(),
    },
    description: {
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.sfProRegular,
    },
    row: {
      backgroundColor: theme.colors.background,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: theme.colors.border,
    },
    searchBox: {
      height: Height.height48,
    },
    searchTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      marginLeft: Spacing.large2,
    },
    poweredContainer: {
      display: 'none',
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
    },
    toggleBtnContainer: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.primary,
      borderRadius: Spacing.medium2,
      height: Spacing.xxxLarge3,
      width: Spacing.xxxLarge3,
      margin: 'auto',
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    headerContainer: {
      paddingHorizontal: Spacing.medium4,
      zIndex: Height.height1,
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
      zIndex: Height.height1,
    },
    searchContainer: {
      paddingHorizontal: Spacing.large2,
    },
    viewIconContainer: {
      width: Percentages.percent15,
      margin: 'auto',
    },
  });
