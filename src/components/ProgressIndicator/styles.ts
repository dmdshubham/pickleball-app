import { BorderRadius, Dimension, FlexDirection, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    marginBottom: Spacing.medium1,
    marginLeft: Spacing.medium4,
  },
  line: {
    width: Dimension.xxSmall3,
    height: Dimension.xxxSmall1,
    borderRadius: BorderRadius.small1,
    marginHorizontal: Spacing.small2,
  },
});
