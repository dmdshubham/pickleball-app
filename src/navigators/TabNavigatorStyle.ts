import { StyleSheet } from 'react-native';
import {
  Spacing,
  Alignment,
  Color,
  InputMode,
  Height,
  CountInt,
  Flex,
  Timeout,
  Position,
  Width,
  PointValue,
  Opacity,
  Radius,
  Elevation,
} from '../constants/common';
import { isiOS } from '@constants/platform';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
  hasButtonNavigation: boolean = false,
) =>
  StyleSheet.create({
    container: {
      backgroundColor: Color.black,
      flexGrow: Flex.flex1,
    },
    mainTabbarStyle: {
      height: Height.height64,
      paddingBottom: Spacing.medium1,
      shadowColor: Color.black,
      shadowOffset: {
        width: Width.width0,
        height: Height.height1,
      },
      shadowOpacity: PointValue.point2,
      shadowRadius: Radius.radius5,
      elevation: Elevation.elevation5,
    },
    tabIconContainer: {
      flex: Flex.flex1,
      paddingTop: isiOS ? Spacing.large2 : Spacing.medium1,
    },
    centerTab: {
      alignSelf: Alignment.center,
      height: Spacing.xLarge1,
      width: Spacing.xLarge1,
      tintColor: Color.black,
    },
    iconPosition: {
      marginTop: isiOS ? Spacing.medium3 : Spacing.xxSmall,
    },
    selectedIconPosition: {
      marginTop: Spacing.small1,
    },
    centerTabStyle: {
      width: Spacing.xxxLarge5,
      height: Spacing.xxxLarge5,
      borderRadius: Spacing.xxxLarge5 / CountInt.count2,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
    selectedTabColor: {
      backgroundColor: theme.colors.primary,
    },
    focusedTab: {
      color: Color.white,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
    displayNone: {
      display: InputMode.none,
    },
    springConfig: {
      stiffness: Timeout.timeout2Sec,
      damping: Spacing.xxxxLarge4,
      mass: Spacing.small2,
    },
    bottomWaveBar: {
      position: Position.absolute,
      bottom: hasButtonNavigation ? Spacing.large3 : Spacing.xxSmall,
      left: Spacing.xxSmall,
      right: Spacing.xxSmall,
    },
    renderCircleStyle: {
      flex: Flex.flex1,
      justifyContent: Alignment.center,
    },
    shadowStyle: {
      shadowColor: theme.colors.iconColor,
      shadowOffset: {
        width: Width.width0,
        height: Spacing.xxSmall,
      },
      shadowOpacity: Opacity.opacity3,
      shadowRadius: Radius.radius5,
      elevation: CountInt.count4,
    },
    renderTabBarStyle: {
      flex: Flex.flex1,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
    dotViewStyle: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    modalContainer: {
      paddingHorizontal: Spacing.xxSmall,
      flex: Flex.flex1,
    },
  });
