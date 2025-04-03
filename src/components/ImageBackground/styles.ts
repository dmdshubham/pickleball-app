import {
  Alignment,
  Dimension,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    height: Percentages.hundred,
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
