import { StyleSheet } from 'react-native';
import {
  Spacing,
  FlexDirection,
  Alignment,
} from '@constants/common';

export const styles = StyleSheet.create({
  textStyle: {
    // marginLeft: Spacing.medium4,
  },
  listItemView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center
  },
});
