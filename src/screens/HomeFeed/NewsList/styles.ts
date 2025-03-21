import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  Height,
  Percentages,
  Spacing,
} from '@constants/common';

export const styles = StyleSheet.create({
  listContainer: {
    marginTop: Spacing.medium1,
    gap: Spacing.medium4
  },
  header: {
    marginHorizontal: Spacing.large3,
    marginBottom: Spacing.small4,
  },
  headerTitle: {
    marginTop: Spacing.medium2,
    marginBottom: Spacing.small3,
  },
  adImg: {
    alignSelf: Alignment.center,
    width: Percentages.percent90,
    height: Spacing.xLarge3,
    marginTop: Spacing.large2,
    borderRadius: BorderRadius.small4,
  },
  adMargin: {
    marginBottom: Spacing.medium4,
    marginHorizontal: Spacing.medium4,
  },
  bottomHight: {
    height: Height.height120
  },
});
