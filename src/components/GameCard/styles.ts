import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  FontSizes,
  FlexDirection,
  Alignment,
  windowHeight,
  Dimension,
  BorderWidth,
  Percentages,
} from '@constants/common';

export const styles = StyleSheet.create({
  listMainView: {
    borderRadius: BorderRadius.medium4,
    marginTop: Spacing.medium4,
  },
  cardHeaderView: {
    borderTopLeftRadius: BorderRadius.medium4,
    borderTopRightRadius: BorderRadius.medium4,
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.medium3,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
  },
  gameTypeView: {
    flexDirection: FlexDirection.row,
    width: Percentages.percent85,
    justifyContent:Alignment.center,
    alignItems:Alignment.center
  },
  gameType: {
    width: Percentages.percent75,
  },
  gameTypeFull: {
    width: Percentages.hundred,
  },
  level: {
    marginLeft: Spacing.small4
  },
  listFooterView: {
    backgroundColor: Color.greyDark,
    borderBottomRightRadius: BorderRadius.medium4,
    borderBottomLeftRadius: BorderRadius.medium4,
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.medium4
  },
  editContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    height: Dimension.xSmall3,
  },
  dateText: {
    marginTop: Spacing.small2,
  },
  addressText: {
    fontSize: FontSizes.fontSmall2,
    marginLeft: Spacing.small2,
  },
  singlesBatImg: {
    height: windowHeight * 0.04,
    width: windowHeight * 0.04,
    borderRadius: windowHeight * 0.02,
    backgroundColor: Color.black,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  rightMargin: {
    marginRight: Spacing.medium4,
  },
  pinkHeartView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginTop: Spacing.medium1,
  },
  buttonsView: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    marginTop: Spacing.medium4,
  },
  invitedView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  userImgView: {
    height: Spacing.medium3,
    width: Spacing.medium3,
    backgroundColor: Color.lightGrey,
    borderRadius: BorderRadius.small4,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    marginRight: Spacing.small3,
  },
  userImage: {
    height: Spacing.medium2,
    width: Spacing.medium2,
    borderRadius: Spacing.medium2 / 2,
  },
  crossContainer:{
    alignItems: Alignment.flex_end,
    justifyContent: Alignment.center,
    flex: Dimension.xxxxSmall2,
  }
});
