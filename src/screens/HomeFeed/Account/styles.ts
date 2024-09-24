import {
  Alignment,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.medium4,
    justifyContent: Alignment.space_between,
    flexDirection: FlexDirection.row,
    paddingVertical: Spacing.medium4,
    borderBottomWidth: 1,
    borderColor: Color.dimGray,
  },
  subContainer: {
    flexDirection: FlexDirection.row,
  },
  marginLeft16: { marginLeft: Spacing.medium4 },
});
