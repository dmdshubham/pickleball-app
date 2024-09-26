import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  Percentages,
  BorderRadius,
  Dimension,
} from '@constants/common';

export const styles = StyleSheet.create({
  modalView: {
    width: Percentages.hundred,
    backgroundColor: Color.black,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    shadowColor: Color.black,
    shadowOffset: {
      width: Dimension.xxxxSmall1,
      height: Spacing.small1,
    },
    shadowOpacity: 0.6,
    shadowRadius: BorderRadius.small2,
    elevation: 5,
    paddingBottom: Dimension.xxxLarge1,
    maxHeight: Percentages.percent90,
  },
  flatlistStyle: {
    gap: Spacing.medium4,
  },
  listMainStyle: {
    marginHorizontal: Spacing.medium4,
    marginTop: Spacing.large3,
  },
});
