import { StyleSheet } from 'react-native';
import { Color, Dimension, Spacing } from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
  },
  subContainer: {
    paddingHorizontal: Spacing.medium4,
    marginTop: Spacing.medium4,
  },
  bottomSpace: {
    height: Dimension.xxxLarge1,
    backgroundColor: Color.black,
  },
});
