import { Color, Dimension, Spacing, Thickness } from '@constants/common';
import { StyleSheet } from 'react-native';

export const topTabStyles = StyleSheet.create({
  tabWrapper: {
    paddingBottom: Dimension.xSmall1,
    borderBottomColor: Color.lightGrey,
    borderBottomWidth: Dimension.xxxxSmall2,
    marginTop: Spacing.small4,
  },
  topTabBottomBar: {
    borderBottomColor: Color.aquaMarine1,
    borderBottomWidth: Thickness.medium1,
  },
  topTabButton: {
    paddingBottom: Spacing.small4,
    paddingHorizontal: Spacing.medium1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.medium4,
  },
});
