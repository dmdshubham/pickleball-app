import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Position,
  Spacing,
  Thickness,
  windowHeight,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const HeightWidth = {
  profilePic: Spacing.spacing216,
};

const styles = StyleSheet.create({
  safeAreaStyle: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.jetBlack,
  },
  bottomsheetView: {
    height: windowHeight / 5,
    padding: Spacing.large1,
  },
  editTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontLarge2,
    color: Color.white,
  },
  btnLogin: {
    marginTop: Spacing.large2,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  spacing16: {
    marginRight: Spacing.medium4,
  },
  footerBg: {
    height: Spacing.xxxxLarge3,
    paddingHorizontal: Spacing.large2,
  },
  footerStyle: {
    backgroundColor: Color.transparent,
  },
  infoContainer: {
    paddingTop: Spacing.large3,
    backgroundColor: Color.jetBlack,
    paddingHorizontal: Spacing.large2,
  },
  groupImage: {
    width: Spacing.spacing156,
    height: Spacing.spacing156,
    borderRadius: BorderRadius.extraLarge,
    borderWidth: BorderWidth.extraSmall1,
    borderColor: Color.white,
  },
  imageView: {
    width: Spacing.spacing156,
    height: Spacing.spacing156,
    alignSelf: Alignment.center,
  },
  groupName: {
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansSemiBold,
    color: Color.white,
    marginBottom: Spacing.small2,
  },
  title: {
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    marginTop: Spacing.xLarge2,
    marginBottom: Spacing.medium1,
  },
  groupDetails: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontSmall2,
    color: Color.white,
    marginBottom: Spacing.small4,
  },
  editIcon: {
    position: Position.absolute,
    bottom: Spacing.xxSmall,
    right: Spacing.large2,
  },
  innerInputStyle: {
    marginTop: Spacing.small3,
    borderWidth: BorderWidth.small1,
    borderColor: Color.shadowGray,
    paddingHorizontal: Spacing.large2,
    borderRadius: BorderRadius.medium2,
    height: Spacing.xxxLarge3,
  },
  inputStyle: {
    borderBottomWidth: BorderWidth.extraSmall,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.interRegular,
  },
  searchBox: {
    height: Height.height48,
  },
  searchTitle: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    marginLeft: Spacing.large2,
  },
  searchContainer: {
    paddingBottom: Spacing.xxSmall,
    backgroundColor: Color.jetBlack,
    paddingTop: Spacing.medium1,
  },
  userItemContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.medium2,
  },
  avatar: {
    width: Spacing.xxLarge3,
    height: Spacing.xxLarge3,
    borderRadius: BorderRadius.large2,
    marginRight: Spacing.medium4,
    borderWidth: Thickness.small2,
    borderColor: Color.white,
  },
  userInfoContainer: {
    flex: Spacing.xSmall1,
  },
  username: {
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
  },
  borderStyle: {
    height: Spacing.xSmall1,
    backgroundColor: Color.dimGray,
    width: Percentages.hundred,
    marginLeft: Percentages.percent18,
  },
  removeButton: {
    borderRadius: Spacing.large3,
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
    paddingVertical: Spacing.spacing7,
    paddingHorizontal: Spacing.medium4,
  },
  removeText: {
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
  },
  rowSpace: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
});

export default styles;
