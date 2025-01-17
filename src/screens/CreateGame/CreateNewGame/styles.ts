import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  FontSizes,
  FlexDirection,
  Alignment,
  windowWidth,
  Fonts,
  Percentages,
  FontWeight,
  BorderWidth,
  Dimension,
} from '@constants/common';
import { isAndroid, isiOS } from '@constants/platform';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.large2,
  },
  setLoc: {
    marginBottom: Spacing.small4,
  },
  marginB20: {
    marginBottom: Spacing.large2,
  },
  rowButtons: {
    width: windowWidth * 0.42,
    justifyContent: Alignment.center,
  },
  iconContainer: {
    paddingTop: isAndroid ? Spacing.medium4 : Spacing.large1,
  },
  timeTextStyle: {
    color: Color.white,
    paddingBottom: isiOS ? 5 : 0,
    fontFamily: Fonts.workSansMedium,
    fontSize: Spacing.large2
  },
  footerBg: {
    height: 80,
    width: Percentages.hundred,
    backgroundColor: Color.black
  },
  toggleContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    marginVertical: Spacing.small2
  },
  sectionBlockTitleText: {
    color: Color.white,
    fontWeight: FontWeight.medium,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large3,
  },
  optionWrapper: {
    borderRadius: Spacing.large3,
    borderWidth: BorderWidth.small1,
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.small3,
    marginHorizontal: Spacing.small1,
    marginVertical: Spacing.small4,
  },
  optionText: {
    color: Color.white,
    fontWeight: FontWeight.medium,
    fontSize: FontSizes.fontLarge2,
  },
  sectionBlockGameType: {
    paddingTop: Spacing.medium2,
  },
  sectionBlockWrapper: {
    marginBottom: Spacing.medium1
  },
  smallText: {
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.sfProRegular,
    color: Color.white,
  },
  maxPlayerInput: {
    marginLeft: Spacing.large2,
    borderBottomWidth: 1,
    borderBottomColor: Color.gray,
    width: 160,
    textAlign: Alignment.center,
    color: Color.white,
    fontSize: FontSizes.fontLarge2,
    paddingBottom: Spacing.small3,
    fontFamily: Fonts.sfProMedium,
  },
  row: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginVertical: Spacing.medium1
  },
  levelContainer: {
    paddingVertical: Spacing.small4,
    paddingHorizontal: Spacing.medium4,
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    marginVertical: Spacing.large2
  },
  normalText: {
    color: Color.white,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Spacing.medium3,
    fontFamily: Fonts.workSansMedium,
    width: windowWidth * 0.7,
  },
  smallLightText: {
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.sfProRegular,
    color: Color.dimGray,
    lineHeight: Spacing.large3,
    paddingVertical: Spacing.medium1
  },
  bottomBorder: {
    borderWidth: BorderWidth.small1,
    borderColor: Color.dimGray,
    marginBottom: Spacing.xLarge2
  },
  paddingVerticalLarge1: {
    paddingVertical: Spacing.large1
  },
  input: {
    flex: Spacing.xSmall1,
    borderBottomWidth: Dimension.xxxxSmall2,
    borderBottomColor: Color.dimGray,
    paddingBottom: Spacing.small4,
    color: Color.white,
    alignItems: Alignment.center,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    height: Spacing.xxxxLarge2,
    marginTop: Spacing.large2,
  },
  ratingButtonBg: {
    backgroundColor: Color.chineseBlack,
  },
  selectSubContainer: {
    flexDirection: FlexDirection.row,
    width: Percentages.hundred,
    justifyContent: Alignment.space_between,
  },
  selectSubView: {
    borderBottomWidth: 1,
    borderColor: Color.dimGray,
  },
  textStyle: {
    color: Color.white,
    paddingBottom: isiOS ? 5 : 0,
    fontFamily: Fonts.workSansMedium,
    fontSize: Spacing.large2
  },
  margin30: {
    marginLeft: Spacing.xxxLarge4
  },
  maxPlayers: {
    marginTop: Spacing.large3,
    marginBottom: Spacing.medium4
  },
  timeComponentContainer: {
    flex: Dimension.xxxxSmall2
  },
});
