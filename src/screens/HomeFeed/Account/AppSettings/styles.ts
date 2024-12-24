import {
  Alignment,
  BorderWidth,
  Color,
  FlexDirection,
  Percentages,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  viewContainer: { height: Percentages.hundred },
  mainView: {
    marginHorizontal: Spacing.medium4,
    paddingVertical: Spacing.medium4,
    borderBottomWidth: BorderWidth.small1,
    borderColor: Color.dimGray,
  },
  subView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.medium4,
  },
  paddingV: {
    paddingVertical: Spacing.xxSmall
  },
  marginL: {
    marginLeft: Spacing.medium2
  },
  rowItems: { 
    flexDirection: FlexDirection.row, 
    alignItems: Alignment.center 
  },
});
