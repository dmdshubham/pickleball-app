import { BorderWidth, Color, FlexDirection } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
      flexDirection: FlexDirection.row
    },
    imageWrapper: {
      borderWidth: BorderWidth.extraSmall1,
      borderColor: Color.white,
      overflow: 'hidden',
    },
  });