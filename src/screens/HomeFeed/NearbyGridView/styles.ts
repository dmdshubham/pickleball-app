import { StyleSheet } from 'react-native';
import {
  Spacing,
  FlexDirection,
  Position,
  Dimension,
} from '@constants/common';

export const styles = StyleSheet.create({
  squareOuterView: {
    flexDirection: FlexDirection.row,
  },
  tourImgView: {
    height: Dimension.xSmall1,
    width: Dimension.xSmall1,
  },
  tableImgView: { 
    position: Position.absolute, 
    bottom: Spacing.xxSmall, 
    right: Spacing.xxSmall,
  }
});
