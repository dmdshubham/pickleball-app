import { Alignment, BorderRadius, FlexDirection } from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    minWidth: 120,
    height: 90,
    overflow: Overflow.HIDDEN,
    borderRadius: BorderRadius.small2,
    zIndex: 100,
  },
  wheelContainer: {
    height: 60,
    minWidth: 38,
    overflow: Overflow.HIDDEN,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
});
  
