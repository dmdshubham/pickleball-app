import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  Percentages,
  BorderRadius,
  Dimension,
  Thickness,
  Alignment,
  FlexDirection
} from '@constants/common';

export const styles = StyleSheet.create({
  centeredView: {
    flex: Spacing.xSmall1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: Color.transparentBlack80Percent,
  },
  modalView: {
    width: Percentages.percent95,
    backgroundColor: Color.chineseBlack,
    borderRadius: BorderRadius.medium4,
    shadowColor: Color.black,
    shadowOffset: {
      width: Dimension.xxxxSmall1,
      height: Spacing.small1,
    },
    shadowOpacity: 0.6,
    shadowRadius: BorderRadius.small2,
    elevation: Thickness.large1,
    minHeight: Dimension.dimension200,
  },
  flatlistStyle: {
    gap: Spacing.medium4,
  },
  listMainStyle: {
    marginTop: Spacing.large3,
    marginBottom: Percentages.percent20
  },
  textView: {
    padding: Spacing.large3
  },
  noCourts:{ 
    marginTop: Spacing.large1 
  },
  noTimes: {
    justifyContent: Alignment.center,
    marginTop: Spacing.large2
  },
  noteText: {
    color: Color.dimGray,
  },
  headingRowText:{
    flexDirection:FlexDirection.row,
    alignItems:Alignment.center,
    justifyContent:Alignment.space_between
  },
  closeIconButton:{
    padding:Spacing.small1
  }
});
