import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  Percentages,
  BorderRadius,
  Dimension,
  Thickness,
  Alignment,
  Position,
  Height,
  FontSizes,
  Fonts,
  BorderWidth,
  zIndex,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { getDropdownHeight } from '@apis/Utils/utils';

export const createStyle = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    centeredView: {
      flex: Spacing.xSmall1,
      justifyContent: Alignment.flex_end,
      alignItems: Alignment.center,
    },
    textInputContainer: {
      borderWidth: Height.height1,
      borderColor: Color.textLight,
      borderRadius: Spacing.medium2,
      paddingHorizontal: Spacing.medium2,
      backgroundColor: Color.transparent,
      height: Dimension.medium3,
      alignItems: Alignment.center,
      color: theme.colors.text,
    },
    textInput: {
      flex: Dimension.xxxxSmall2,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
      paddingLeft: Spacing.xxSmall,
      backgroundColor: Color.transparent,
      color: theme.colors.text,
      lineHeight: Spacing.large3,
      height:Percentages.hundred,
    },
    listView: {
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.medium1,
      marginTop: Spacing.medium1,
      paddingHorizontal: Spacing.medium1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.border,
      color: theme.colors.text,
      maxHeight: getDropdownHeight(),
    },
    description: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.sfProRegular,
      color: theme.colors.text,
    },
    row: {
      backgroundColor: theme.colors.background,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: theme.colors.border,
      color: theme.colors.text,
    },
    poweredContainer: {
      display: 'none',
    },
    suggestionsContainer: {
      position: Position.absolute,
      left: Dimension.xxxxSmall1,
      right: Dimension.xxxxSmall1,
      borderRadius: BorderRadius.medium2,
      zIndex: zIndex.zIndex1,
      marginBottom: Spacing.small4,
    },
    modalView: {
      width: Percentages.hundred,
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.medium4,
      shadowColor: theme.colors.background,
      shadowOffset: {
        width: Dimension.xxxxSmall1,
        height: Spacing.small1,
      },
      shadowOpacity: 0.6,
      shadowRadius: BorderRadius.small2,
      elevation: Thickness.large1,
      flex: Spacing.xSmall1,
    },
  });
