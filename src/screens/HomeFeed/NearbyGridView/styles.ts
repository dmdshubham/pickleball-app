import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  FlexDirection,
  Alignment,
  Position,
  Dimension,
} from '@constants/common';

export const styles = StyleSheet.create({
  squareView: {
    flex: Spacing.xSmall1,
    backgroundColor: Color.greyDark,
    padding: Spacing.medium4,
    borderRadius: BorderRadius.medium4,
    margin: Spacing.medium1,
  },
  squareOuterView: {
    flexDirection: FlexDirection.row,
  },
  imageView: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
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
