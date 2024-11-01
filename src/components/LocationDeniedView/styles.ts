import {
    Alignment,
    Color,
    FlexDirection,
    Spacing
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  accessDeniedTextContainer:{
    backgroundColor: Color.greyDark, 
    padding:Spacing.large2
  },
  enableLocationBtnContainer:{
    paddingTop:Spacing.medium3,
    flexDirection: FlexDirection.row,
    justifyContent:Alignment.flex_end,
  }
  
});
