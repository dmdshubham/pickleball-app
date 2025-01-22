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
  Position,
  Spacing,
} from '@constants/common';
import { rh, rw } from '@utils/commonUtils';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    padding: Spacing.medium4,
    marginBottom: Spacing.medium4,
  },
  scoreTitle: {
    fontSize: FontSizes.fontSmall4,
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
  },
  matchDetails: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.large2,
  },
  team: {
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    flex: Dimension.xxxxSmall2,
  },
  playerName: {
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.sfProRegular,
    color: Color.white,
    marginBottom: Dimension.xxxSmall2,
    marginTop: Dimension.xxxSmall1,
    textAlign: Alignment.center,
  },
  scoreContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    marginHorizontal: Dimension.xxxSmall2,
    position: Position.absolute,
    alignSelf: Alignment.center,
    top: -Spacing.xLarge2,
  },
  score: {
    color: Color.black,
    fontSize: FontSizes.fontLarge2,
    fontFamily: Fonts.workSansSemiBold,
  },
  scoreDivider: {
    color: Color.arcticLime,
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.sfProRegular,
    marginHorizontal: Dimension.xxxSmall1,
  },
  scoreView: {
    backgroundColor: Color.arcticLime,
    height: Dimension.xLarge2,
    width: Dimension.medium3,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    borderRadius: BorderRadius.medium2,
  },
  devider: {
    height: Spacing.xSmall1,
    backgroundColor: Color.borderColor,
    marginVertical: Spacing.large2,
  },
  userIconStyle: {
    height: Spacing.xLarge3,
    width: Spacing.xLarge3,
    borderRadius: BorderRadius.large50,
  },
  internalScorText: {
    fontSize: FontSizes.fontLarge2,
    fontFamily: Fonts.workSansSemiBold,
    color: Color.white,
    textAlign: Alignment.center,
  },
  internalScoreDevider: {
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.sfProRegular,
    color: Color.white,
  },
  scoreViewHeader: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    paddingBottom: Spacing.large2,
  },
  internalScoreContainer: {
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    borderRadius: BorderRadius.small3,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    marginVertical: Spacing.small5,
    paddingHorizontal: Spacing.small4,
    paddingVertical: Spacing.small1,
  },
  absoluteOptions: {
    top: rh(Spacing.xLarge3),
    right: rw(Spacing.large3),
  },
  scoreCardContainer: {
    marginTop: Spacing.xLarge2,
  },
});
