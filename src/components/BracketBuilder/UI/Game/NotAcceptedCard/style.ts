import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  FlexDirection,
  Alignment,
  windowHeight,
  Dimension,
  FontWeight,
  Position,
} from '@constants/common';

export const styles = StyleSheet.create({
  wrapper: {
    borderRadius: BorderRadius.medium4,
    marginHorizontal: Spacing.medium4,
    marginBottom: Spacing.medium4,
    backgroundColor: Color.greyDark,
  },
  container: {
    borderRadius: BorderRadius.medium4,
    marginBottom: Spacing.medium4,
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.medium3,
    backgroundColor: Color.greyDark,
  },
  topContainer: {
    marginTop:Spacing.medium2,
    gap:Spacing.medium2
  },
  timeView: {
    flexDirection: FlexDirection.row,
  },
  rowView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  marginTop: {
    marginTop: Spacing.medium2
  },
  subContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  textStyle: {
    marginLeft: Spacing.small2,
  },
  gameTitleStyle: {
    marginLeft: Spacing.small4,
  },
  iconContainer: {
    height: Dimension.xSmall1,
    width: Dimension.xSmall1,
    borderRadius: BorderRadius.medium2,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    padding: Spacing.small2,
  },
  singlesBatImg: {
    height: windowHeight * 0.04,
    width: windowHeight * 0.04,
    borderRadius: windowHeight * 0.02,
    backgroundColor: Color.black,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    paddingRight:Spacing.small2
  },
  rightMargin: {
    marginRight: Spacing.medium4,
  },
  cardHeaderView: {
    borderTopLeftRadius: BorderRadius.medium4,
    borderTopRightRadius: BorderRadius.medium4,
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.medium4,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
  },
  fontMedium500:{
    fontWeight:FontWeight.medium
  },
  descriptionContainer:{
    flexDirection: FlexDirection.row, gap: Spacing.medium1, marginTop: Spacing.medium3
  },
  profileIcon:{
    borderRadius:Spacing.spacing100,
    height:Dimension.xSmall3, 
    width:Dimension.xSmall3
  },
  bottomBtnContainer:{
    position: Position.relative,
    alignSelf: Alignment.center,
    backgroundColor: Color.transparent,
    paddingTop: Spacing.xxSmall,
  }
});
