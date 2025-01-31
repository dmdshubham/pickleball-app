import { Alignment, BorderRadius, Color, Dimension, Height, Position, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    height:Height.height30,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  activeTrack: {
    height: Dimension.xxxSmall3,
    backgroundColor: Color.arcticLime,
    borderRadius: BorderRadius.large4,
    position: Position.absolute,
    left: Spacing.xxSmall, 
    top: Spacing.xxSmall,
  },
  inActiveTrack: {
    height: Dimension.xxxSmall3,
    backgroundColor: Color.greyDark, 
    position: Position.relative,
    borderRadius: BorderRadius.large4,
  },
  thumb: {
    width: Dimension.medium1,
    height: Dimension.medium1,
    borderRadius: BorderRadius.large2,
    backgroundColor: Color.arcticLime,
    position: Position.absolute,
    top: Spacing.xxSmall,
  },
});
