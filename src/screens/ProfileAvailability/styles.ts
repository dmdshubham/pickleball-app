import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  Percentages,
  Position,
  Spacing,
  windowWidth,
} from '../../constants/common';
import { isiOS } from '@constants/platform';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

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
    },
    row: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      marginBottom: Spacing.medium2,
    },
    singleButton: {
      marginBottom: Spacing.medium1,
    },
    rowButtons: {
      width: Percentages.percent48,
      justifyContent: Alignment.space_between,
    },
    textWrapper: {
      marginTop: Spacing.medium2,
    },
    marginTop24: {
      marginTop: Spacing.large3,
    },
    selectTimeContainer: {
      backgroundColor: Color.dimGray,
      opacity: 0.95,
      alignItems: Alignment.center,
      flex: 1,
      justifyContent: Alignment.center,
    },
    selectView: {
      backgroundColor: theme.colors.background,
      padding: Spacing.large3,
      width: Percentages.percent90,
      borderRadius: Spacing.medium4,
    },
    selectSubContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    selectSubView: {
      borderBottomWidth: 1,
      borderColor: theme.colors.defalutButtonBackground,
    },
    textStyle: {
      color: theme.colors.text,
      paddingBottom: isiOS ? 5 : 0,
      fontFamily: Fonts.workSansMedium,
      fontSize: Spacing.large2,
    },

    btnLogin: {
      marginTop: Spacing.medium4,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    spacing16: {
      marginRight: Spacing.medium4,
    },
    availabileTimeView: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      paddingVertical: Spacing.small4,
      marginBottom: Spacing.medium4,
      backgroundColor: theme.colors.defalutButtonBackground,
      borderRadius: Spacing.xLarge2,
    },
    crossIcon: {
      right: Spacing.medium4,
      position: Position.absolute,
    },
    footerBg: {
      height: 80,
      width: Percentages.hundred,
      backgroundColor: theme.colors.background,
    },
    absoluteModalContainer: {
      height: Percentages.hundred,
      width: Percentages.hundred,
      justifyContent: Alignment.center,
      position: Position.absolute,
      zIndex: Spacing.xSmall1,
    },
  });
