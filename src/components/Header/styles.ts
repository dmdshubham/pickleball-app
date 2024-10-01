import { Alignment, Color, FlexDirection, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: FlexDirection.row,
    backgroundColor: Color.greyDark,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium2,
  },
  headerTxt: {
    color: Color.arcticLime,
  },
  flex1: {
    flex: 1,
  },
  disabledRight:{
    opacity:0.5
  }
});
