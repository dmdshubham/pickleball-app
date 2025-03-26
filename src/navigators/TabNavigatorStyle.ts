import { StyleSheet } from 'react-native';
import { Spacing, Alignment, Color, InputMode, Height } from '../constants/common';
import { isiOS } from '@constants/platform';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flexGrow: 1,
  },
  mainTabbarStyle: {
    backgroundColor: Color.tabBackground,
    height: isiOS ? Height.height80 : Height.height64,
  },
  tabIconContainer: {
    flex:1,
    paddingTop: isiOS ? Spacing.large2 : Spacing.medium1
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
    marginTop: Spacing.medium3,
    tintColor: Color.black,
  },
  dotViewStyle: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  centerTabStyle: {
    width: Spacing.xxxLarge5,
    height: Spacing.xxxLarge5,
    borderRadius: Spacing.xLarge1,
    backgroundColor: Color.arcticLime,
    marginBottom: Spacing.xxLarge3,
    alignItems: Alignment.center,
    justifyContent:Alignment.center,
  },
  focusedTab: {
    color: Color.white,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  displayNone: {
    display: InputMode.none,
  },
});
