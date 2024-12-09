import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Position,
  Spacing,
  Thickness,
} from '@constants/common';
import { rh } from '@utils/commonUtils';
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
  membersCount: {
    fontSize: FontSizes.fontSmall2,
    color: Color.lightGrey,
    fontFamily: Fonts.sfProRegular,
    paddingTop: Spacing.small3,
  },
  borderStyle: {
    height: Spacing.xSmall1,
    backgroundColor: Color.borderColor,
    width: Percentages.hundred,
    marginLeft: Percentages.percent20,
  },
  spaceBetweenView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  viewText: {
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
  },
  viewBox: {
    borderWidth: BorderWidth.small1,
    borderRadius: BorderRadius.large2,
    borderColor: Color.arcticLime,
    paddingHorizontal: Spacing.large1,
    paddingVertical: Spacing.small3,
  },
  hotGroupIcon: {
    position: Position.absolute,
    bottom: Spacing.xxSmall,
    right: Spacing.xxSmall,
  },
  parentContainer: {
    flex: Spacing.xSmall1,
    backgroundColor: Color.chineseBlack,
  },
  listEmptyComponent: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    flex: Spacing.xSmall1,
  },
  noChannelText:{
    marginTop:rh(Spacing.small3)
  }
});
export default styles;
