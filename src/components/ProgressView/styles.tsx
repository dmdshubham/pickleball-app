import { Alignment, FlexDirection, windowWidth } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  topView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  stepperContainer: {
    width: windowWidth * 0.8,
  },
});
