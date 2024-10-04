import { Alignment, BorderRadius, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  adImg: {
    alignSelf: Alignment.center,
    marginTop: Spacing.large2,
    borderRadius: BorderRadius.small4,
  },
  adMargin: {
    marginBottom: Spacing.medium4,
  },
});
