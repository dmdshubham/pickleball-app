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
import { LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme) =>
  StyleSheet.create({
    centeredView: {
      flex: Spacing.xSmall1,
      justifyContent: Alignment.flex_end,
      alignItems: Alignment.center,
    },
    modalView: {
      width: Percentages.hundred,
      backgroundColor: theme.colors.buttonText,
      borderRadius: BorderRadius.medium4,
      shadowColor: theme.colors.buttonText,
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
      marginTop: Spacing.large3,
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
    },
    accessLocationContainer: {
      flex: Dimension.xxxxSmall2,
      marginTop: Spacing.large2,
    },
    margin0: {
      marginHorizontal: Spacing.xxSmall,
    },
  });
