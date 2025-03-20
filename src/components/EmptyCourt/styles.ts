import { Alignment, Dimension, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: Dimension.xxxxSmall2,
    justifyContent:Alignment.center,
    alignItems:Alignment.center,
  },
  textStyle:{
    marginTop:Spacing.medium1
  }
});
