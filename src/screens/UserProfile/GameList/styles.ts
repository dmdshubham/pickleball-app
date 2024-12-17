import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.chineseBlack,
  },
  list: {
    paddingVertical: Spacing.medium4,
  },
  card: {
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    padding: Spacing.medium4,
    marginBottom: Spacing.medium4,
    marginHorizontal: Spacing.medium4,
  },
  date: {
    color: Color.white,
    fontSize: FontSizes.fontMedium5,
    fontFamily: Fonts.workSansMedium,
    marginBottom: Dimension.xxxSmall2,
  },
  time: {
    color: Color.white,
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansRegular,
    marginBottom: Dimension.xxxSmall2,
  },
  location: {
    color: Color.white,
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.sfProRegular,
  },
  matchDetails: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.large2,
  },
  team: {
    alignItems: Alignment.center,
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
  spacing16: {
    height: Spacing.medium4,
  },
  buttonContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingHorizontal: Spacing.large2,
  },
  fontSmall14: {
    fontSize: FontSizes.fontSmall4,
  },
  fontMedium1: {
    fontSize: FontSizes.fontMedium1,
  },
});
