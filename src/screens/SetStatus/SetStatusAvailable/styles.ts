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
    paddingHorizontal: Spacing.small3,
  },
  setLoc: {
    marginTop: Dimension.xxSmall3,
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
  },
  toggleView:{
    height: 20,
    width: 36,
    backgroundColor:'#C6C5C8',
    borderRadius:12,
    justifyContent: 'center',
    paddingHorizontal:2
  },
  courtListViewItem:{
    flexDirection: FlexDirection.row,
    justifyContent:'space-between',
    padding: 6,
    paddingLeft: 16,
    paddingRight: 10
  },
  courtListFirstItem:{
    flexDirection: FlexDirection.row,
    justifyContent:'space-between',
    padding: 8,
    backgroundColor: '#2C2934',
    borderRadius: 16,
    paddingLeft: 16,
    paddingRight: 10,
    alignItems:'center'
  },
  checkButton:{
    height:20,
    width:20,
    borderColor:'#C6C5C8',
    borderRadius:10,
    borderWidth:1
  },
  flatlistStyle:{
    gap:8
  }
});