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
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  subContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    flex: Dimension.xxxxSmall2,
  },
  circle: {
    width: Dimension.xSmall2,
    height: Dimension.xSmall2,
    borderRadius: Dimension.xSmall2 / CountInt.count2,
    borderWidth: BorderWidth.extraSmall1,
    borderColor: Color.white,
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
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.workSansMedium,
    color: Color.chineseBlack,
  },
  image: {
    width: Percentages.hundred,
    height: Percentages.hundred,
    resizeMode: ResizeMode.cover,
    borderRadius: BorderRadius.medium3,
  },
  userName: {
    marginLeft: Spacing.medium4,
    fontSize: FontSizes.fontMedium5,
    fontFamily: Fonts.workSansMedium,
    width: Percentages.percent75,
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
});
