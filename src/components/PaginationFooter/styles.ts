import { Alignment, Color, FontSizes, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  footerLoader: {
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    padding: Spacing.medium1
  },
  footerText: {
    fontSize: FontSizes.fontMedium1,
    color: Color.dimGray,
    marginTop: Spacing.small4,
  },
});
