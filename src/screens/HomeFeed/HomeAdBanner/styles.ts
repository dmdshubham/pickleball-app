import { StyleSheet } from 'react-native';
import { Height, Spacing, windowWidth } from '@constants/common';

export const styles = StyleSheet.create({
  adImg: {
    marginHorizontal: Spacing.medium4,
    height: Height.height192,
    width: windowWidth - 2 * Spacing.medium4,
    borderRadius: Spacing.medium4,
    marginVertical: Spacing.small4,
  },
});
