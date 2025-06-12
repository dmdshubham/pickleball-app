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
} from '../constants/common';
import { isiOS } from '@constants/platform';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flexGrow: Flex.flex1,
  },
  mainTabbarStyle: {
    backgroundColor: Color.transparent,
    height: Height.height64,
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
  dotViewStyle: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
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
});
