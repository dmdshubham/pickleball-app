import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Spacing,
  Thickness,
} from '@constants/common';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  channelContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium4,
    paddingVertical: Spacing.medium2,
  },
  channelAvatar: {
    width: Height.height56,
    height: Height.height56,
    borderRadius: Spacing.spacing90,
    borderWidth: Thickness.small2,
    borderColor: Color.white,
  },
  channelInfo: {
    flex: Spacing.xSmall1,
    marginLeft: Spacing.medium4,
  },
  channelName: {
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
  },
  channelLastMessage: {
    fontSize: FontSizes.fontSmall4,
    color: Color.lightGrey,
    fontFamily: Fonts.interRegular,
    paddingTop: Spacing.small3,
  },
  unreadBadge: {
    backgroundColor: Color.arcticLime,
    borderRadius: Spacing.spacing90,
    height: Dimension.xxSmall3,
    width: Dimension.xxSmall3,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  unreadText: {
    color: Color.black,
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.workSansMedium,
  },
  borderStyle: {
    height: Spacing.xSmall1,
    backgroundColor: Color.borderColor,
    width: Percentages.hundred,
    marginLeft: Percentages.percent20,
  },
  timetext: {
    fontSize: FontSizes.fontSmall2,
    color: Color.lightWhite,
    fontFamily: Fonts.sfProRegular,
  },
  spaceBetweenView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  membersText: {
    fontSize: FontSizes.fontSmall4,
    color: Color.lightGrey,
    fontFamily: Fonts.interRegular,
    marginTop: Spacing.small1,
  },
  organizerText: {
    fontSize: FontSizes.fontSmall4,
    color: Color.white,
    fontFamily: Fonts.interRegular,
    marginTop: Spacing.small1,
  },
});
export default styles;
