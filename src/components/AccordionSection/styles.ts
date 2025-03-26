import { Alignment, Color, FlexDirection, FontSizes, FontWeight, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {},
  header: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between ,
    alignItems: Alignment.center, 
  },
  headerText: {
    fontSize:FontSizes.fontMedium5,
    fontWeight:FontWeight.medium,
    color: Color.white,
  },
  checkboxContainer: {
    flexDirection: FlexDirection.row,
    alignItems:Alignment.center , 
    marginTop: Spacing.medium4,
    justifyContent: Alignment.space_between ,
  },
  checkboxLabel: {
    fontSize: Spacing.medium4,
    color: Color.white,
  },
})