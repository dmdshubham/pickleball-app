import { Alignment, BorderWidth, Color, Dimension, FlexDirection, Overflow } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
      flexDirection: FlexDirection.row
    },
    imageWrapper: {
      borderWidth: BorderWidth.extraSmall1,
      borderColor: Color.white,
      overflow: Overflow.hidden,
    },
    defaultImage: {
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      borderRadius: Dimension.xSmall3 /2,
      height: Dimension.xSmall3 ,
      width: Dimension.xSmall3,
      backgroundColor: Color.lightGrey,
    }
  });