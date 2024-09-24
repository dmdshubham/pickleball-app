import { FlexDirection, FontSizes, Percentages, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    marginVertical: Spacing.small1,
  },
  day: {
    width: Percentages.percent15,
    fontSize: FontSizes.fontMedium1,
  },
  time: {
    fontSize: FontSizes.fontMedium1,
  },
});
