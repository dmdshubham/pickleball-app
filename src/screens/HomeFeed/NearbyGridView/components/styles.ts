import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  FlexDirection,
  Alignment,
} from '@constants/common';

export const styles = StyleSheet.create({
  squareView: {
    flex: Spacing.xSmall1,
    backgroundColor: Color.greyDark,
    padding: Spacing.medium4,
    borderRadius: BorderRadius.medium4,
    margin: Spacing.medium1,
  },
  imageView: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
});
