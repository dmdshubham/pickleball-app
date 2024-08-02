import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  Dimension,
  BorderWidth,
  BorderRadius,
  FlexDirection,
  Alignment,
  windowWidth,
  Position,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.large2,
  },
  setLoc: {
    marginTop: Dimension.xxxLarge1,
    marginBottom: Spacing.large2,
  },
  selectCourtsView:{
    flexDirection: FlexDirection.row,
    height:50 ,
    justifyContent: Alignment.space_between,
    alignItems:Alignment.center
  },
  plusIconView:{
    height: 32,
    width: 32,
    backgroundColor: '#D9F518',
    borderRadius: 16,
    justifyContent:Alignment.center,
    alignItems: Alignment.center
  },
  horizontalLine:{
    height:1,
    backgroundColor:'#C6C5C8'
  }
});
