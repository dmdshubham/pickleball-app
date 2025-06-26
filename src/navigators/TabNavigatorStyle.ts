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
  Dimension,
  Width,
  PointValue,
  Opacity,
  Radius,
} from '../constants/common';
import { isiOS } from '@constants/platform';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      backgroundColor: Color.black,
      flexGrow: Flex.flex1,
    },
    mainTabbarStyle: {
      backgroundColor: Color.tabBlack,
      height: isiOS ? Height.height80 : Height.height64,
      paddingBottom: Spacing.medium1,
    },
    tabIconContainer: {
      flex: Flex.flex1,
      paddingTop: isiOS ? Spacing.large2 : Spacing.medium1,
    },
    bottomTabIcon: {
      height: Spacing.xLarge1,
      width: Spacing.xLarge1,
      color: Color.tabUnselected,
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
      backgroundColor: Color.arcticLime,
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
      bottom: Spacing.xxSmall,
      left: Spacing.xxSmall,
      right: Spacing.xxSmall,
    },
    centerTabIcon: {
      width: Dimension.xLarge2,
      height: Dimension.xLarge2,
      borderRadius: Dimension.xLarge2 / CountInt.count2,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      backgroundColor: theme.colors.linkColor,
      bottom: Spacing.large1,
      shadowColor: Color.black,
      shadowOffset: {
        width: Width.width0,
        height: Height.height1,
      },
      shadowOpacity: PointValue.point2,
      shadowRadius: Spacing.small1,
      elevation: Spacing.xSmall1,
      zIndex: 100,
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
      elevation:CountInt.count4
    },
    renderTabBarStyle: {
      flex: Flex.flex1,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
  });
