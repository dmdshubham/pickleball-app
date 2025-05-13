import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Spacing,
  windowWidth,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.chineseBlack,
    flex: Flex.flex1,
  },
  innerContainer: {
    backgroundColor: Color.jetBlack,
    flex: Flex.flex1,
  },
  headerTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    marginLeft: Spacing.large2,
  },
  headerContainer: {
    backgroundColor: Color.chineseBlack,
  },
  headerRightView: {
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    height: Height.height32,
    width: Height.height32,
    borderRadius: BorderRadius.medium4,
    backgroundColor: Color.arcticLime,
  },
  userprofileView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  contentContainer: {
    flex: Flex.flex1,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },

  profileImageView: {
    height: Spacing.xxxLarge3,
    width: Spacing.xxxLarge3,
    borderRadius: BorderRadius.large4,
    borderWidth: BorderWidth.borderWidth2,
    borderColor: Color.white,
  },
  detailContainer: {
    marginLeft: Spacing.medium4,
    flex: Flex.flex1,
  },
  noUserFound: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    alignSelf: Alignment.center,
    marginBottom: Spacing.medium3,
    marginTop: Spacing.medium1,
  },
  noTopSpace: {
    marginTop: Spacing.xxSmall,
  },
  headerDesc: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontSmall4,
    color: Color.white,
    lineHeight: Height.height20,
    flex: Flex.flex1,
  },
  marginBottom: {
    marginBottom: Spacing.medium3,
  },
  followButton: {
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
    borderRadius: BorderRadius.large2,
    alignItems: Alignment.flex_end,
    justifyContent: Alignment.center,
    paddingHorizontal: Spacing.large3,
    paddingVertical: Spacing.small3,
  },
  buttonText: {
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
  },
  listContainer: {
    marginTop: Spacing.medium3,
    paddingHorizontal: Spacing.medium4,
  },
  seperator: {
    height: Height.height1,
    backgroundColor: Color.dimGray,
    marginLeft: Percentages.percent15,
    marginVertical: Spacing.medium3,
  },
  userNameFont: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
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
    width: windowWidth * 0.34,
  },
  smallWidth: { width: windowWidth * 0.2 },
  alertText: {
    color: Color.white,
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
  },
  headText: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    color: Color.arcticLime,
  },
  descText: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    lineHeight: Height.height24,
    marginTop: Spacing.medium1,
  },
  marginBtm: {
    marginBottom: Spacing.large2,
  },
  noHorizontalPadding: {
    paddingHorizontal: Spacing.xxSmall,
  },
  smallHorizontalPadding: {
    paddingHorizontal: Spacing.medium1,
    paddingVertical: Spacing.small2,
  },
  listItemContainer: {
    alignItems: Alignment.flex_start,
  },
});
