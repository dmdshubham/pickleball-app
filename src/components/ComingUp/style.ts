import {
  Alignment,
  BorderRadius,
  Color,
  FlexDirection,
  FontWeight,
  Height,
  Spacing
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  friendsContainer: {
    paddingHorizontal: Spacing.large2,
    paddingBottom: Spacing.medium3,
    flexDirection: FlexDirection.column,
    justifyContent:Alignment.center,
    backgroundColor:Color.chineseBlack,
    
  },
  featureText: {
    justifyContent:Alignment.center,
    paddingVertical: Spacing.large3,
    fontWeight: FontWeight.medium,
    lineHeight: Height.height40,
    margin:'auto'
  },
  descriptionText: {
    marginTop:Height.height20,
    padding: Spacing.medium4,
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
  },
  alignCenterIcon:{
    margin: 'auto'
  }
});
