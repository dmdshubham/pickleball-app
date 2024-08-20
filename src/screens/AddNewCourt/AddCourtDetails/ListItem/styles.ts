import { StyleSheet } from 'react-native';
import {
  Alignment, 
  BorderRadius, 
  BorderWidth, 
  Color, 
  Dimension, 
  FlexDirection,
  Spacing
} from '@constants/common';

export const styles = StyleSheet.create({
  listItemMainView:{
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    borderRadius: BorderRadius.large4,
    padding: Spacing.small3,
    flexDirection: FlexDirection.row,
    marginTop: Spacing.medium1,
    paddingHorizontal: Spacing.large2,
    alignItems: Alignment.center, 
    alignSelf: Alignment.flex_start
  },
  checkboxView: {
    height: Dimension.xxSmall3,
    width: Dimension.xxSmall3,
    borderRadius: BorderRadius.medium1,
    borderWidth: BorderWidth.small1,
    borderColor: Color.lightGrey,
    marginLeft: Spacing.medium4
  },
});
