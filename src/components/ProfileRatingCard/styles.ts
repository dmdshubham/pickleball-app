import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  CountInt,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Position,
  ResizeMode,
  Spacing,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  subContainer: {
    flexDirection: FlexDirection.row,
    flex: Dimension.xxxxSmall2,
    alignItems: Alignment.center,
  },
  circle: {
    width: Dimension.medium3,
    height: Dimension.medium3,
    borderRadius: Dimension.medium3 / CountInt.count2,
    borderWidth: BorderWidth.small1,
    borderColor: Color.iris,
    overflow: Overflow.HIDDEN,
  },
  ratingContainer: {
    position: Position.absolute,
    backgroundColor: Color.arcticLime,
    bottom: Dimension.xxxxSmall1,
    right: -Dimension.xSmall1,
    width: Dimension.xSmall3,
    borderRadius: BorderRadius.medium1,
    alignItems: Alignment.center,
    borderWidth: BorderWidth.extraSmall1,
    borderColor: Color.greyDark,
    paddingVertical: Spacing.xSmall1,
  },
  ratingText: {
    marginTop: Spacing.small2,
    marginLeft: Spacing.medium2,
    fontSize: FontSizes.fontSmall4,
    fontFamily: Fonts.interRegular,
  },
  image: {
    width: Percentages.hundred,
    height: Percentages.hundred,
    // borderRadius: BorderRadius.medium3,
  },
  userName: {
    marginLeft: Spacing.medium2,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
    width: Percentages.percent75,
    marginBottom: Spacing.small3,
  },
  removeContainer: {
    paddingHorizontal: Spacing.medium4,
    paddingVertical: Spacing.small3,
    borderRadius: BorderRadius.large4,
    borderColor: Color.arcticLime,
  },
  statusButtonStyle: {
    height: Dimension.xSmall2,
    width: Dimension.xxLarge4,
  },
  statusButtonTitleStyle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Spacing.large2,
  },
  buttonRowContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  declineButtonStyle: {
    height: Dimension.xSmall2,
    width: Dimension.xxLarge4,
    marginLeft: Spacing.small4,
  },
  partnerWithText: {
    marginLeft: Spacing.small2,
    color: Color.iris,
  },
  partnerWithWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    marginBottom: Spacing.medium1,
  },
  partnerDownRightWrapperStyle: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginLeft: Spacing.medium2,
    marginTop: Spacing.small2,
  },
  partnerPlayerNameStyle: {
    marginLeft: Spacing.small2,
    width: Percentages.percent90,
  },
});
