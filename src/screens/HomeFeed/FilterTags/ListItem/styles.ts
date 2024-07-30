import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  BorderRadius,
  BorderWidth,
  FlexDirection,
} from '@constants/common';

export const styles = StyleSheet.create({
  tagView: {
    paddingVertical: Spacing.small2,
    borderColor: Color.white,
    borderRadius: BorderRadius.medium4,
    borderWidth: BorderWidth.small1,
    paddingHorizontal: Spacing.medium3,
    flexDirection: FlexDirection.row,
  },
});
