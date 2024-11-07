import { Alignment, BorderRadius, FlexDirection, Overflow } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    minWidth: 120,
    height: 90,
    overflow: Overflow.hidden,
    borderRadius: BorderRadius.small2,
    zIndex: 100,
  },
  wheelContainer: {
    height: 60,
    minWidth: 38,
    overflow: Overflow.hidden,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
});
  
