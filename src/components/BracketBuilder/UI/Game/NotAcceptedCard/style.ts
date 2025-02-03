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
  Percentages,
  BorderWidth,
} from '@constants/common';
import { rw } from '@utils/commonUtils';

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
    height: rw(Dimension.xSmall3),
    width: rw(Dimension.xSmall3),
    borderRadius: rw(Dimension.xSmall3) / Spacing.small1,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
  },
  bottomBtnContainer:{
    position: Position.relative,
    alignSelf: Alignment.center,
    backgroundColor: Color.transparent,
    paddingTop: Spacing.xxSmall,
  },
  locationRowWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginBottom: rw(Spacing.medium2),
  },
  iconStyle: {
    marginRight: rw(Spacing.small2),
    right: rw(Spacing.small1),
  },
  listEmptyContainer: {
    backgroundColor: Color.greyDark,
    justifyContent: Alignment.center,
    padding: rw(Spacing.medium4),
    borderRadius: BorderRadius.medium4,
  },
  locationTextWidth: {
    width: Percentages.percent95,
  },
});
