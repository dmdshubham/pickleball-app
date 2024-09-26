import { Color, Dimension, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.chineseBlack,
  },
  chatHeaderWrapper: {
    paddingTop: Spacing.large3,
    paddingHorizontal: Spacing.large3,
  },
  safeAreaContianer:{
    flex: Dimension.xxxxSmall2,
    backgroundColor:Color.chineseBlack
  }
});
