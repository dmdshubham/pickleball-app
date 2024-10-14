import {
  Alignment,
  Dimension,
  Position,
  Spacing,
  windowHeight,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    height: windowHeight,
  },
  image: {
    flex: Dimension.xxxxSmall2,
    justifyContent: Alignment.center,
  },
  gradient: {
    flex: Dimension.xxxxSmall2,
    position: Position.absolute,
    left: Spacing.xxSmall,
    right: Spacing.xxSmall,
    top: Spacing.xxSmall,
    bottom: Spacing.xxSmall,
  },
});
