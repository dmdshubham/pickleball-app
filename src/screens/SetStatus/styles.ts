import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  Dimension,
  BorderWidth,
  BorderRadius,
  FlexDirection,
  Alignment,
  windowWidth,
  Position,
  Percentages,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof DarkTheme | typeof LightTheme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.buttonText,
      flexGrow: Spacing.xSmall1,
    },
    mainContainer: {
      backgroundColor: theme.colors.buttonText,
      flex: Spacing.xSmall1,
    },
    topTabItemStyle: {
      marginRight: Spacing.medium1,
      borderWidth: BorderWidth.small1,
      borderColor: Color.white,
      borderRadius: BorderRadius.large4,
      paddingHorizontal: Spacing.medium1,
    },
    buttonsView: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_around,
      position: Position.absolute,
      bottom: Spacing.xxLarge3,
      alignItems: Alignment.center,
      width: windowWidth,
    },
    tabStyle: {
      height: Spacing.xxxLarge2,
      width: Percentages.hundred,
      marginTop: Spacing.medium4,
      paddingLeft: Spacing.small5,
    },
    bottomSpace: {
      height: Dimension.dimension120,
      backgroundColor: theme.colors.background,
      position: Position.absolute,
      width: Percentages.percent110,
      bottom: Spacing.xxSmall,
    },
    crossIconStyle: {
      justifyContent: Alignment.center,
    },
    headerContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      marginTop: Spacing.medium2,
    },
    footerStyle: {
      bottom: Spacing.xLarge4,
      position: Position.absolute,
      width: Percentages.percent90,
      alignItems: Alignment.center,
    },
    youNotLooking: {
      color: Color.dimGray,
      marginTop: Spacing.large3,
      paddingHorizontal: Spacing.medium1,
    },
  });
