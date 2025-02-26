import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  Percentages,
  BorderRadius,
  Dimension,
  BorderWidth,
  Position,
  Alignment,
  FontSizes,
  Fonts,
  ResizeMode,
  FlexDirection,
} from '@constants/common';

export const styles = StyleSheet.create({
  modalView: {
    width: Percentages.hundred,
    backgroundColor: Color.black,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    shadowColor: Color.black,
    shadowOffset: {
      width: Dimension.xxxxSmall1,
      height: Spacing.small1,
    },
    shadowOpacity: 0.6,
    shadowRadius: BorderRadius.small2,
    elevation: 5,
    paddingBottom: Dimension.xxxLarge1,
  },
  flatlistStyle: {
    gap: Spacing.medium4,
  },
  listMainStyle: {
    marginHorizontal: Spacing.medium4,
    marginTop: Spacing.large3,
  },

  circle: {
    width: Dimension.medium3,
    height: Dimension.medium3,
    borderRadius: BorderRadius.large4,
    borderWidth: BorderWidth.extraSmall1,
    borderColor: Color.white,
  },
  ratingContainer: {
    position: Position.absolute,
    backgroundColor: Color.arcticLime,
    bottom: 0,
    right: -25,
    width: Dimension.xSmall3,
    borderRadius: BorderRadius.medium1,
    alignItems: Alignment.center,
    borderWidth: BorderWidth.extraSmall1,
    borderColor: Color.greyDark,
    paddingVertical: Spacing.xSmall1,
  },
  ratingText: {
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.workSansMedium,
    color: Color.chineseBlack,
  },
  image: {
    width: Percentages.hundred,
    height: Percentages.hundred,
    resizeMode: ResizeMode.cover,
    borderRadius: BorderRadius.large50,
  },
  cardContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
  },
  rowView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  detailView: {
    paddingLeft: Spacing.medium4,
    flex: Dimension.xxxxSmall2,
  },
  subContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  dotStyle: { color: Color.arcticLime, fontSize: FontSizes.fontMedium3 },
  textStyle: {
    marginLeft: Spacing.small2,
  },
  timeStyle: {
    fontFamily: Fonts.workSansRegular,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
    color: Color.white,
  },
  nameStyle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium5,
    lineHeight: Spacing.large3,
    color: Color.white,
    width: Percentages.percent80,
  },
  mainView: {
    marginHorizontal: Spacing.medium4,
  },
  gameType: { color: Color.arcticLime },
  userImgView: {
    height: Percentages.hundred,
    width: Percentages.hundred,
    backgroundColor: Color.lightGrey,
    borderRadius: BorderRadius.large50,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  alignStart: { justifyContent: Alignment.flex_start },
});
