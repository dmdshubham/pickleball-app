import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
  windowWidth,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  userItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.flex_start,
  },
  avatar: {
    width: Height.height40,
    height: Height.height40,
    borderRadius: Height.height20,
    marginRight: Spacing.medium2,
  },
  borderLine: {
    flex: Flex.flex1,
  },
  innerView: {
    flex: Flex.flex1,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.flex_start,
    paddingBottom: Spacing.medium1,
    marginBottom: Spacing.medium4,
    borderBottomWidth: BorderWidth.small1,
    borderBottomColor: Color.dimGray,
  },
  name: {
    color: Color.white,
    fontSize: Spacing.medium4,
    fontFamily: Fonts.workSansMedium,
  },
  ratings: {
    color: Color.aquaMarine1,
    fontSize: Spacing.medium3,
    fontFamily: Fonts.interRegular,
    lineHeight: Spacing.large3,
  },
  details: {
    color: Color.white,
    fontSize: FontSizes.fontSmall4,
    fontFamily: Fonts.interRegular,
    lineHeight: Height.height20,
  },
  defaultImage: {
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    borderRadius: Dimension.xSmall4 / 2,
    height: Dimension.xSmall4,
    width: Dimension.xSmall4,
    backgroundColor: Color.lightGrey,
  },
  imageWrapper: {
    borderWidth: BorderWidth.extraSmall1,
    borderColor: Color.white,
    overflow: Overflow.HIDDEN,
    marginRight: Spacing.medium4,
  },
  buttonText: {
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
  },
  followButtonText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.chineseBlack,
  },
  followButtonNew: {
    backgroundColor: Color.arcticLime,
    paddingVertical: Spacing.small3,
    borderRadius: BorderRadius.large2,
    alignItems: Alignment.center,
    borderWidth: BorderWidth.small1,
    width: windowWidth * 0.25,
    borderColor: Color.arcticLime,
    justifyContent: Alignment.center,
    paddingHorizontal: Spacing.large1,
  },
  btnColor: { backgroundColor: Color.chineseBlack },
});
