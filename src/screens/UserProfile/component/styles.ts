import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  PaddleSize,
  Percentages,
  Position,
  Spacing,
  windowHeight,
  windowWidth,
} from '@constants/common';

export const styles = StyleSheet.create({
  bottomsheetView: {
    height: windowHeight / 4,
    padding: Spacing.medium3,
    marginBottom: Spacing.xxxLarge4,
  },
  editSubText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    marginLeft: Spacing.medium4,
  },
  editPhotoView: {
    paddingVertical: Spacing.medium1,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  alertText: {
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontLarge2,
    lineHeight: Spacing.xLarge3,
  },
  overlay: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.transparentLightBlack,
    justifyContent: Alignment.center,
  },
  bottomSheet: {
    backgroundColor: Color.chineseBlack,
    borderRadius: BorderRadius.large2,
    padding: Spacing.large3,
    width: Percentages.percent85,
    alignSelf: Alignment.center,
  },
  btnLogin: {
    marginTop: Spacing.medium4,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  spacing16: {
    marginRight: Spacing.medium4,
  },
  reportDescriptionText: {
    color: Color.white,
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large3,
    marginTop: Spacing.large2,
  },
  reasonContainer: {
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    padding: Spacing.medium4,
    marginVertical: Spacing.small4,
    borderWidth: BorderWidth.small1,
  },
  selectedReasonContainer: {
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    padding: Spacing.medium4,
    marginVertical: Spacing.small4,
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
  },
  resonText: {
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium5,
    lineHeight: Spacing.large3,
  },
  innerInputStyle: {
    marginTop: Spacing.medium1,
  },
  parentInputStyle: {
    marginTop: Spacing.large2,
  },
  reportSuccessView: {
    alignSelf: Alignment.center,
    marginBottom: Spacing.large2,
  },
  emptyStateText: {
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large3,
  },
  emptyStateIcon: {
    alignSelf: Alignment.center,
    marginTop: Spacing.large3,
  },
  followerContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_around,
    marginTop: Spacing.large2,
  },
  followerBoxView: {
    alignItems: Alignment.center,
    backgroundColor: Color.greyDark,
    paddingVertical: Spacing.medium3,
    borderRadius: Spacing.medium4,
    paddingHorizontal: Dimension.xxSmall3,
  },
  followerNumber: {
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    fontSize: FontSizes.fontLarge2,
  },
  followerLabel: {
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    fontSize: FontSizes.fontSmall4,
    marginTop: Spacing.small3,
  },

  paddleContainer: {
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    flex: Dimension.xxxxSmall2,
  },
  listContainer: {
    marginTop: Spacing.large3,
    gap: Spacing.large3,
    paddingHorizontal: Spacing.large3,
  },
  columnView: {
    gap: Spacing.medium4,
  },
  locationView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    marginVertical: Spacing.medium2,
  },
  address: {
    marginLeft: Spacing.small2,
    maxWidth: Dimension.xxxxLarge2,
  },
  paddleIcon: {
    height: PaddleSize,
    width: PaddleSize,
  },
  listItemContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium4,
    paddingVertical: Spacing.medium2,
  },
  listItemName: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    flex: Spacing.xSmall1,
    marginLeft: Spacing.medium2,
  },
  initialsCircle: {
    width: Spacing.xxLarge3,
    height: Spacing.xxLarge3,
    borderRadius: BorderRadius.large4,
    backgroundColor: Color.white,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  followButtonText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.chineseBlack,
  },
  followButton: {
    backgroundColor: Color.arcticLime,
    paddingVertical: Spacing.small3,
    borderRadius: BorderRadius.large2,
    alignItems: Alignment.center,
    borderWidth: BorderWidth.small1,
    width: windowWidth * 0.34,
  },
  followingSuggetionButton: {
    backgroundColor: Color.transparent,
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
    width: windowWidth * 0.34,
  },
  followingSuggestionButtonText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
  },
});
