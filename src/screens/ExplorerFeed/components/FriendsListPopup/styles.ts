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
  Height,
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
    borderRadius: BorderRadius.medium3,
  },
  cardContainer: {
    flexDirection: FlexDirection.row,
  },
  rowView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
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
    marginLeft: Spacing.xxLarge1,
    width: Percentages.percent70,
  },
  mainView: {
    marginTop: Spacing.medium4,
    marginHorizontal: Spacing.medium4,
  },
  gameType: { color: Color.arcticLime },
  dot: {
    height: Height.height5,
    width: Height.height5,
    borderRadius: BorderRadius.small2,
    backgroundColor: Color.arcticLime,
    marginHorizontal: Spacing.small2,
    marginTop: Spacing.small1,
  },
});
