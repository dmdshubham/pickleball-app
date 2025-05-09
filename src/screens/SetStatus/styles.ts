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

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flexGrow: Spacing.xSmall1,
    paddingHorizontal: Spacing.large2,
  },
  mainContainer: {
    backgroundColor: Color.black,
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
  },
  bottomSpace: {
    height: Dimension.xxxLarge1,
    backgroundColor: Color.chineseBlack,
    position: Position.absolute,
    bottom: Dimension.xxxxSmall1,
    width: Percentages.percent110,
  },
  crossIconStyle: {
    justifyContent: Alignment.center,
  },
  headerContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    marginTop: Spacing.medium2,
  },
});
