import { StyleSheet } from 'react-native';
import {
  Spacing,
  Alignment,
  Color,
  InputMode,
  Height,
  CountInt,
  Flex,
  Position,
  Width,
  Opacity,
  Radius,
  Elevation,
  FlexDirection,
} from '../constants/common';
import { isiOS } from '@constants/platform';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
  bottomHeight: number,
) =>
  StyleSheet.create({
    container: {
      backgroundColor: Color.black,
      flexGrow: Flex.flex1,
    },
    mainTabbarStyle: {
      height: Height.height70,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      position: Position.absolute,
      bottom: bottomHeight,
      left: Spacing.xxSmall,
      right: Spacing.xxSmall,
      backgroundColor: Color.transparent,
      shadowColor: Color.black,
      shadowOffset: { width: Width.width0, height: -Height.height5 },
      shadowOpacity: Opacity.opacity1,
      shadowRadius: Radius.radius4,
      elevation: Elevation.elevation6,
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
    },
    selectedTabColor: {
      backgroundColor: theme.colors.primary,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    displayNone: {
      display: InputMode.none,
    },
    dotViewStyle: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    modalContainer: {
      paddingHorizontal: Spacing.xxSmall,
      flex: Flex.flex1,
    },
    navigationBarColor: {
      backgroundColor: isiOS ? Color.white : Color.black,
      height: bottomHeight,
    },
  });
