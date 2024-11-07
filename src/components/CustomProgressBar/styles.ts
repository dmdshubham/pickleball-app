import { StyleSheet } from 'react-native';
import { BorderRadius, Color, Dimension, Percentages } from '../../constants/common';
import { Overflow } from '@enums/ENUM';

export const styles = StyleSheet.create({
  container: {
    height: Dimension.xxxSmall1,
    backgroundColor: Color.gray,
    borderRadius: BorderRadius.extraLarge,
    overflow: Overflow.HIDDEN,
  },
  progressBar: {
    height: Percentages.hundred,
    borderRadius: BorderRadius.extraLarge,
    borderTopLeftRadius: BorderRadius.extraLarge,
    borderBottomLeftRadius: BorderRadius.extraLarge,
  },
});
