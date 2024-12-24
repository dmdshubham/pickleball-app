import {
  Alignment,
  Color,
  FlexDirection,
  Percentages,
  Spacing
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  accessDeniedTextContainer:{
    backgroundColor: Color.greyDark, 
    padding:Spacing.medium4,
    marginHorizontal:Spacing.medium4,
    flexDirection:FlexDirection.row,
    borderRadius:Spacing.medium4,
    justifyContent:Alignment.space_between
  },
  enableLocationBtnContainer:{
    flexDirection: FlexDirection.row,
    justifyContent:Alignment.flex_end,
    width:Percentages.percent50,
    alignItems:Alignment.center
  },
  buttonStyle:{
    paddingVertical:Spacing.small3, paddingHorizontal: Spacing.large1, height: 'auto'
  },
  textStyle:{
    width: Percentages.percent50, lineHeight: Spacing.large1
  }
  
});
