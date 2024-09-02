import { Alignment, FlexDirection, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  rateYourSelfContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
  },
  marginTop32: {
    marginTop: Spacing.xLarge3,
  },
  marginBottom8: {
    marginBottom: Spacing.small4,
  },
});
