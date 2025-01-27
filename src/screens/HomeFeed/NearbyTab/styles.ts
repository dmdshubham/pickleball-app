import { StyleSheet } from 'react-native';
import { Height, Spacing } from '@constants/common';
import { verticalScale } from '@utils/commonUtils';

export const styles = StyleSheet.create({
  container: {
    flex: Spacing.xSmall1,
  },
  friendsPlaying: {
    marginVertical: Spacing.small4,
    marginHorizontal: Spacing.medium1,
  },
  bottomContainer: {
    height: verticalScale(Height.height120)
  },
  loaderMargin: {
    marginTop: Spacing.spacing100,
  }
});
