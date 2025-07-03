import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  Dimension,
  BorderWidth,
  BorderRadius,
  FlexDirection,
  Alignment,
  Percentages,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.buttonText,
      flex: Spacing.xSmall1,
      paddingHorizontal: Spacing.small3,
    },
    setLoc: {
      marginTop: Dimension.xxSmall3,
      marginBottom: Spacing.large2,
    },
    selectCourtsView: {
      flexDirection: FlexDirection.row,
      paddingBottom: Spacing.medium1,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
    },
    plusIconView: {
      height: Dimension.xSmall3,
      width: Dimension.xSmall3,
      backgroundColor: theme.colors.primary,
      borderRadius: BorderRadius.medium4,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    horizontalLine: {
      height: Dimension.xxxxSmall2,
      backgroundColor: Color.lightGrey,
      marginBottom: Spacing.medium4,
    },
    toggleView: {
      height: Dimension.xxSmall3,
      width: Dimension.xSmall4,
      borderRadius: BorderRadius.medium2,
      justifyContent: Alignment.center,
      paddingHorizontal: Spacing.small1,
    },
    courtListViewItem: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      padding: Spacing.small3,
      paddingLeft: Spacing.medium4,
      paddingRight: Spacing.medium1,
      backgroundColor: theme.colors.background,
      marginTop: 8,
      borderRadius: 12,
    },
    courtListFirstItem: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      padding: Spacing.small4,
      backgroundColor: Color.greyDark,
      borderRadius: BorderRadius.medium4,
      paddingLeft: Spacing.medium4,
      paddingRight: Spacing.medium1,
      alignItems: Alignment.center,
    },
    checkButton: {
      height: Dimension.xxSmall3,
      width: Dimension.xxSmall3,
      borderColor: Color.lightGrey,
      borderRadius: BorderRadius.medium1,
      borderWidth: BorderWidth.small1,
    },
    flatlistStyle: {
      gap: Spacing.small4,
    },
    listFirstItemView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    viewText: {
      marginLeft: Spacing.small4,
      lineHeight: Spacing.xLarge2,
    },
    courtName: {
      width: Percentages.percent90,
      paddingVertical: 5,
    },
    noCourts: {
      marginTop: Spacing.large1,
    },
    noTimes: {
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      paddingVertical: Spacing.large1,
    },
    noteText: {
      color: Color.dimGray,
      textAlign: Alignment.center,
    },
    viewTextDisabled: {
      color: Color.dimGray,
      marginLeft: Spacing.small4,
      lineHeight: Spacing.xLarge2,
    },
  });
