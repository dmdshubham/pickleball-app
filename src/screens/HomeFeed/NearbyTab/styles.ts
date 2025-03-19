import { StyleSheet } from 'react-native';
import { Color, Height, Percentages, Spacing } from '@constants/common';
import { verticalScale } from '@utils/commonUtils';

export const styles = StyleSheet.create({
  container: {
    flex: Spacing.xSmall1,
    marginTop: Spacing.medium4
  },
  friendsPlaying: {
    marginVertical: Spacing.small4,
    marginHorizontal: Spacing.medium1,
  },
  bottomContainer: {
    height: verticalScale(Height.height120)
  },
  horizontalRule:{
    width: Percentages.hundred, 
    marginTop: Spacing.medium2, 
    backgroundColor: Color.greyDark
  }
});
