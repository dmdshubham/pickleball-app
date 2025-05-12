import {
  Alignment,
  BorderRadius,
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
} from '@constants/common';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  safeAreaStyle: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.chineseBlack,
  },
  title: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    color: Color.white,
    marginLeft: Spacing.large2,
  },
  borderStyle: {
    height: Spacing.xSmall1,
    backgroundColor: Color.dimGray,
    width: Percentages.hundred,
    marginLeft: Percentages.percent18,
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
    marginLeft: Spacing.medium3,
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
  role: {
    fontSize: FontSizes.fontSmall4,
    color: Color.lightGrey,
    fontFamily: Fonts.sfProRegular,
    marginRight: Spacing.medium1,
  },
  moreOptionsButton: {
    padding: Spacing.small4,
  },
  confirmationOverlay: {
    position: Position.absolute,
    top: Spacing.xxSmall,
    left: Spacing.xxSmall,
    right: Spacing.xxSmall,
    bottom: Spacing.xxSmall,
    backgroundColor: Color.rgbaBlack,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  searchContainer: {
    padding: Spacing.medium4,
    paddingBottom: Spacing.xxSmall,
    backgroundColor: Color.jetBlack,
    paddingTop: Spacing.large4,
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
  membersText: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    color: Color.white,
    marginLeft: Spacing.large2,
    marginTop: Spacing.large2,
  },
});

export default styles;
