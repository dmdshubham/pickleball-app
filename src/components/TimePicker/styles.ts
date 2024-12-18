import { Alignment, BorderRadius, Dimension, FlexDirection } from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    minWidth: Dimension.dimension125,
    height: Dimension.dimension110,
    overflow: Overflow.HIDDEN,
    borderRadius: BorderRadius.small2,
    zIndex: 100,
  },
  wheelContainer: {
    height:  Dimension.dimension125,
    minWidth:  Dimension.medium4,
    overflow: Overflow.HIDDEN,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
});
  
