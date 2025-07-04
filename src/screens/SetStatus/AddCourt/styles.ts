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
  Flex,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyle = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    centeredView: {
      flex: Spacing.xSmall1,
      justifyContent: Alignment.flex_end,
      alignItems: Alignment.center,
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
    flatlistStyle: {
      gap: Spacing.medium4,
    },
    listMainStyle: {
      marginTop: Spacing.large1,
      marginBottom: Spacing.xLarge2,
    },
    textView: {
      marginBottom: Dimension.xLarge4,
    },
    textBottomSpace: {
      marginBottom: Spacing.large3,
    },
    flatlistContainer: {
      paddingBottom: Spacing.large2,
    },
    horizontalLine: {
      height: Dimension.xxxxSmall2,
      backgroundColor: Color.aquaMarine1,
      marginTop: Spacing.small4,
    },
    topHeadingText: {
      marginBottom: Spacing.large2,
    },
    sectionTitleView: {
      marginBottom: Spacing.medium1,
      marginTop: Spacing.large2,
    },
    bottomSpace: {
      height: Dimension.xxxLarge1,
      backgroundColor: Color.black,
      position: Position.absolute,
      bottom: Percentages.zero,
      width: Percentages.percent110,
      paddingHorizontal: Spacing.large3,
    },
    indicatorWrapper: {
      justifyContent: Alignment.center,
      flex: Flex.flexPoint7,
    },
    courtListContainerStyle: {
      flexGrow: Flex.flex1,
      paddingBottom: Spacing.xxxxLarge2,
    },
    noLocationContainer: {
      marginBottom: Spacing.xxLarge3,
      justifyContent: Alignment.center,
    },
  });
