import { Color, Dimension, Percentages, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  horizontalRule: {
    height: Dimension.xxxxSmall2,
    backgroundColor: Color.lightGrey,
    marginVertical: Spacing.large3,
    width: Percentages.percent40,
  },
});
