import { Alignment, Color, Dimension, FlexDirection, Opacity, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    height: Dimension.xLarge1,
    flexDirection: FlexDirection.row,
    backgroundColor: Color.greyDark,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium2,
  },
  headerTxt: {
    color: Color.arcticLime,
  },
  flex1: {
    flex: Spacing.xSmall1,
  },
  disabledRight:{
    opacity:Opacity.opacity5
  }
});
