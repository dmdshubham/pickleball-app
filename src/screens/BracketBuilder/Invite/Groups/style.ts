import {
  Color,
  Dimension,
  Spacing
} from '@constants/common';
import { StyleSheet } from 'react-native';
  
export const styles = StyleSheet.create({
  friendsContainer: {
    paddingHorizontal:Spacing.medium3,
    backgroundColor:Color.chineseBlack,
    flex: Dimension.xxxxSmall2
  },
  buttonContainer:{
    paddingTop:Spacing.medium3,
  }
});
