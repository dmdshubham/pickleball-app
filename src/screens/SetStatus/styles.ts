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
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.large2,
  },
  setLoc: {
    marginTop: Dimension.xxxLarge1,
    marginBottom: Spacing.small4,
  },
  topTabItemStyle: {
    marginRight: Spacing.medium1,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    borderRadius: BorderRadius.large4,
    paddingHorizontal: Spacing.medium1,
  },
  youNotLooking: {
    color: Color.lightGrey,
    marginTop: Spacing.large2,
  },
  buttonsView: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_around,
    position: Position.absolute,
    bottom: Spacing.xxLarge3,
    alignItems: Alignment.center,
    width: windowWidth,
  },
  tabStyle: { height: Spacing.xxxLarge5 },
});
