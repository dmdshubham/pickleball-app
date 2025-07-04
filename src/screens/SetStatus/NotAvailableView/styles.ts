import { StyleSheet } from 'react-native';
import { Spacing, Color, Alignment, Dimension } from '@constants/common';

export const styles = StyleSheet.create({
  youNotLooking: {
    color: Color.lightGrey,
    marginTop: Spacing.large2,
  },
  notPlaying: {
    flex: Dimension.xxxxSmall2,
    alignItems: Alignment.center,
  },
  addBanner: { 
    marginTop: Spacing.large3, 
    marginBottom: Spacing.spacing120 
  },
});
