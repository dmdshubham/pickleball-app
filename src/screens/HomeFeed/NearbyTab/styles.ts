import { StyleSheet } from 'react-native';
import { Height, Spacing } from '@constants/common';
import { verticalScale } from '@utils/commonUtils';

export const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.large2,
  },
  bottomContainer: {
    height: verticalScale(Height.height250)
  }
});
