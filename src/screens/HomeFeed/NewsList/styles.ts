import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  Percentages,
  Spacing,
  windowWidth,
} from '@constants/common';

export const styles = StyleSheet.create({
  listContainer: {
    marginTop: Spacing.medium1,
  },
  adImg: {
    alignSelf: Alignment.center,
    width: Percentages.percent90,
    height: Spacing.xLarge3,
    marginTop: Spacing.large2,
    borderRadius: BorderRadius.small4,
  },
});
