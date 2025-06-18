import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  Dimension,
  Alignment,
  FlexDirection,
  Height,
  Position,
  Percentages,
  CountInt,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    justifyContent: Alignment.flex_end,
    position: Position.absolute,
    width: Percentages.hundred,
    height: Percentages.hundred,
    paddingBottom: Spacing.spacing90,
    zIndex: CountInt.count1,
  },
  buttonContainer: {
    flexDirection: FlexDirection.row,
    backgroundColor: Color.arcticLime,
    borderRadius: BorderRadius.large6,
    paddingHorizontal: Spacing.medium2,
    marginBottom: Spacing.xLarge1,
    alignItems: Alignment.center,
    height: Height.height56,
    marginHorizontal: Spacing.medium4,
  },
  buttonText: {
    marginLeft: Spacing.medium4,
  },
  messageIcon: {
    color: Color.chineseBlack,
    marginRight: Dimension.xxxSmall2,
  },
  blurViewStyle: {
    position: Position.absolute,
    top: Spacing.xxSmall,
    left: Spacing.xxSmall,
    bottom: Spacing.xxSmall,
    right: Spacing.xxSmall,
    backgroundColor: Color.rgbaBlack,
  },
});