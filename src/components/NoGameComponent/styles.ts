import { StyleSheet } from 'react-native';
import { Alignment, HOME_CARD_FULL_WIDTH, Spacing } from '@constants/common';

export const styles = StyleSheet.create({
  noData: {
    alignItems: Alignment.center,
    paddingTop: Spacing.xxSmall,
    width: HOME_CARD_FULL_WIDTH
  },
  noDataText: {
    textAlign: Alignment.center,
    marginBottom: Spacing.medium2,
  },
});
