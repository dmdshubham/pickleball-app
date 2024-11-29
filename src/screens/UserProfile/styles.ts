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
  Spacing,
  windowHeight,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.chineseBlack,
    flex: Spacing.xSmall1,
  },
  headerTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    color: Color.white,
    marginLeft: Spacing.large2,
  },
  semiContainer: {
    paddingHorizontal: Spacing.large2,
  },
  userprofileView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginTop: Spacing.large3,
  },
  profileImageView: {
    height: Spacing.xxxxLarge3,
    width: Spacing.xxxxLarge3,
    borderRadius: BorderRadius.large50,
  },
  detailContainer: {
    marginLeft: Spacing.large2,
  },
  userNameFont: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    color: Color.white,
  },
  userLocation: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontSmall2,
    color: Color.white,
    marginTop: Spacing.small2,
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
    paddingHorizontal: Dimension.xxSmall4,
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
  actionButtons: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    marginTop: Spacing.xxLarge1,
  },
  followButton: {
    flex: Spacing.xSmall1,
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
    borderRadius: BorderRadius.large2,
    marginHorizontal: Spacing.small3,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  buttonText: {
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
  },
  moreButton: {
    height: Spacing.xxLarge1,
    width: Spacing.xxLarge1,
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
    borderRadius: BorderRadius.large50,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    marginHorizontal: Spacing.small3,
  },
  tabs: {
    flexDirection: FlexDirection.row,
    paddingHorizontal: Spacing.large2,
    marginTop: Spacing.large3,
  },
  activeTabText: {
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    fontSize: FontSizes.fontLarge2,
  },
  inActiveTabText: {
    fontFamily: Fonts.workSansMedium,
    color: Color.aquaMarine1,
    fontSize: FontSizes.fontLarge2,
  },
  activeTab: {
    flex: Spacing.xSmall1,
    padding: Spacing.medium1,
    alignItems: Alignment.center,
    borderBottomWidth: BorderWidth.extraSmall3,
    borderBottomColor: Color.aquaMarine1,
  },
  inActiveTab: {
    flex: Spacing.xSmall1,
    padding: Spacing.medium1,
    alignItems: Alignment.center,
  },
  flatlistStyle: {
    gap: Spacing.medium4,
    paddingHorizontal: Spacing.large3,
    marginTop: Spacing.xLarge2,
  },
  bottomsheetView: {
    height: windowHeight / 4,
    padding: Spacing.medium3,
  },
  editSubText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    marginLeft: Spacing.medium4,
  },
  btnLogin: {
    marginTop: Spacing.large2,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  spacing16: {
    marginRight: Spacing.medium4,
  },
  editOptioView: {
    paddingBottom: Spacing.medium1,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  editPhotoView: {
    paddingVertical: Spacing.medium1,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  paddleIcon: {
    height: PaddleSize,
    width: PaddleSize,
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
});
