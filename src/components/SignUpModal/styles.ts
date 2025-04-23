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
    backgroundColor: Color.jetBlack,
  },
  modalView: {
    width: Percentages.percent90,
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
  },
  topImg: {
    alignItems: Alignment.center,
  },
  textView: {
    padding: Spacing.medium4
  },
  crossIcon: {
    alignItems: Alignment.flex_end
  },
  title: {
    textAlign: Alignment.center,
  },
  subHead: {
    marginVertical: Spacing.medium4,
    textAlign: Alignment.center,
  },
  btnLogin: {
    flexDirection: FlexDirection.row,
    justifyContent:Alignment.space_between,
  },
  spacing16: {
    marginRight: Spacing.medium4,
  },
  LoginButtonIconStyle: { 
    marginLeft: Spacing.medium1 
  },

});
