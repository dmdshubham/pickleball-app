import { StyleSheet } from 'react-native';
import {
  Color,
  Dimension,
  Percentages,
  FlexDirection,
  Alignment,
  Spacing,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    height: Dimension.medium4,
    backgroundColor: Color.onyx,
    width: Percentages.hundred,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.large2,
  },
  buttonContainer: {
    alignItems: Alignment.center,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    flex: 0.3,
  },
});
