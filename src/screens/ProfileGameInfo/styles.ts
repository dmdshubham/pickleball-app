import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Percentages,
  Spacing,
  windowWidth,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: Spacing.xSmall1,
      paddingHorizontal: Spacing.large3,
      backgroundColor: theme.colors.background,
    },
    topView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.large3,
      paddingVertical: Spacing.medium2,
    },
    stepperContainer: {
      width: windowWidth * 0.8,
    },
    scrollViewContent: {
      flexGrow: Spacing.xSmall1,
      paddingBottom: Dimension.xxxxLarge2,
    },
    subcontainer: {
      flexGrow: Spacing.xSmall1,
      marginVertical: Spacing.large1,
    },
    sectionLabel: {
      marginTop: Spacing.large2,
      marginBottom: 10,
    },
    row: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      marginTop: Spacing.small4,
    },
    singleButton: {
      marginBottom: Spacing.medium1,
      justifyContent: Alignment.space_between,
    },
    rowButtons: {
      width: windowWidth * 0.42,
      justifyContent: Alignment.center,
    },
    textWrapper: {
      marginTop: Spacing.medium2,
    },
    footerBg: {
      height: 100,
      width: Percentages.hundred,
      backgroundColor: theme.colors.background,
    },
    marginTopButtons: {
      marginTop: Spacing.small4,
    },
  });
