import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  Alignment,
  Dimension,
  Position,
} from '@constants/common';

export const styles = StyleSheet.create({
  youNotLooking: {
    color: Color.lightGrey,
    marginTop: Spacing.large2,
  },
  notPlaying: {
    flex: Dimension.xxxxSmall2,
    alignItems: Alignment.center,
  },
  addBanner: { position: Position.absolute, bottom: Spacing.xxxxLarge4 },
});
