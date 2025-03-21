import { StyleSheet } from 'react-native';
import {
  Spacing,
  FlexDirection,
  Alignment,
  Dimension,
  Color,
  BorderRadius,
  BorderWidth,
  Percentages,
} from '@constants/common';

export const styles = StyleSheet.create({
  textStyle: {
    marginLeft: Spacing.medium4,
    width: Percentages.percent80,
    marginTop: Spacing.small5,
  },
  listItemView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  checkButton: {
    height: Dimension.xxSmall3,
    width: Dimension.xxSmall3,
    borderColor: Color.lightGrey,
    borderRadius: BorderRadius.medium1,
    borderWidth: BorderWidth.small1,
  },
  listFirstItemView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    flex: Spacing.xSmall1,
  },
  width100: { width: Percentages.hundred },
});
