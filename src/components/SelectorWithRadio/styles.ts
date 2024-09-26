import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  FlexDirection,
  Alignment,
  Dimension,
  BorderWidth,
} from '@constants/common';

export const styles = StyleSheet.create({
  selectorView:{
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.medium1,
    paddingLeft: Spacing.large2,
    paddingRight: Spacing.medium4,
    borderRadius: BorderRadius.large4,
    alignItems: Alignment.center,
    borderWidth: BorderWidth.small1
  },
  checkButton:{
    height: Dimension.xxSmall3,
    width: Dimension.xxSmall3,
    borderColor: Color.lightGrey,
    borderRadius: BorderRadius.medium1,
    borderWidth: BorderWidth.small1,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  selectedRadio: {
    borderColor: Color.chineseBlack,
    backgroundColor: Color.chineseBlack
  },
});
