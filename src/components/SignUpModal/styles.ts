import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  Percentages,
  BorderRadius,
  Dimension,
  Thickness,
  Alignment
} from '@constants/common';

export const styles = StyleSheet.create({
  centeredView: {
    flex: Spacing.xSmall1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: 'rgba(103, 101, 109, 0.7)',
  },
  modalView: {
    width: Percentages.percent95,
    backgroundColor: Color.black,
    borderRadius: BorderRadius.medium4,
    shadowColor: Color.black,
    shadowOffset: {
      width: Dimension.xxxxSmall1,
      height: Spacing.small1,
    },
    shadowOpacity: 0.6,
    shadowRadius: BorderRadius.small2,
    elevation: Thickness.large1,
  },
  flatlistStyle: {
    gap: Spacing.medium4,
  },
  listMainStyle: {
    marginTop: Spacing.medium2,
    marginBottom: Percentages.percent20
  },
  textView: {
    padding: Spacing.large3
  },
  subHead: {
    marginTop: Spacing.medium4
  }
});
