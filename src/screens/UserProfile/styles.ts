import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Position,
  Spacing,
} from '@constants/common';
import { rw } from '@utils/commonUtils';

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
    paddingHorizontal: Spacing.large3,
  },
  userprofileView: {
    marginTop: Spacing.small2,
    width: Spacing.xxxxLarge2,
  },
  profileImageView: {
    height: Spacing.xxxxLarge2,
    width: Spacing.xxxxLarge2,
    borderRadius: BorderRadius.large50,
    borderWidth: BorderWidth.extraSmall1,
  },
  statusIcon: {
    position: Position.absolute,
    bottom: Spacing.small3,
    right: -Spacing.small3,
  },
  userStatus: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontSmall4,
  },
  userNameFont: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    marginTop: Spacing.small2,
  },
  addressContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginTop: Spacing.small2,
  },
  userLocation: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
    color: Color.lightGrey,
    marginTop: Spacing.small2,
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
  unFollowButton: {
    flex: Spacing.xSmall1,
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
    borderRadius: BorderRadius.large2,
    marginHorizontal: Spacing.small3,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    backgroundColor: Color.arcticLime,
  },
  unFollowButtonText: {
    fontFamily: Fonts.workSansMedium,
    color: Color.black,
    fontSize: FontSizes.fontMedium1,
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
  listContainer: {
    marginTop: Spacing.large3,
    gap: Spacing.large3,
    paddingHorizontal: Spacing.large3,
  },
  myQrCodeText: {
    alignSelf: Alignment.center,
  },
  scanIconStyle: {
    marginRight: rw(Spacing.medium1),
  },
  joinedGameNameText: {
    marginVertical: rw(Spacing.medium4),
  },
});
