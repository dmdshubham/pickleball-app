import { Alignment, BorderWidth, Color, Dimension, FlexDirection} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
      flexDirection: FlexDirection.row
    },
    imageWrapper: {
      borderWidth: BorderWidth.extraSmall1,
      borderColor: Color.white,
      overflow: Overflow.HIDDEN,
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