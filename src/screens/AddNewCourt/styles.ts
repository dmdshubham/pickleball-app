import { StyleSheet } from 'react-native';
import { Color, Dimension, Spacing } from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    backgroundColor: Color.black,
  },
  subContainer: {
    paddingHorizontal: Spacing.medium4,
    marginTop: Spacing.large2
  },
  bottomSpace: {
    height: Dimension.xxxLarge1,
    backgroundColor: Color.black,
  },
});
