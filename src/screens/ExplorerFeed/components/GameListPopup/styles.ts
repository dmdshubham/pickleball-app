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
    paddingBottom: Spacing.small4,
    maxHeight: Percentages.percent90,
  },
  listMainStyle: {
    marginTop: Spacing.medium1,
    marginHorizontal: Spacing.medium4,
    paddingTop: Spacing.medium4,
  },
});
