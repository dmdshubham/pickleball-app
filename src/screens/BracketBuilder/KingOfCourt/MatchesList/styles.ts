import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  CountInt,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { rh } from '@utils/commonUtils';

export const styles = StyleSheet.create({
  safeArea: {
    paddingTop: Spacing.xxSmall,
  },
  remainMatch: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
  },
  container: {
    flex: Spacing.xSmall1,
    marginTop: Spacing.xLarge2,
    flexGrow: Flex.flex1,
  },
  startMatchContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.flex_end,
  },
  startOverContainer: {
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium3,
    borderRadius: Spacing.large3,
    paddingVertical: Spacing.small2,
  },
  refreshIconView: {
    marginLeft: Spacing.small4,
  },
  list: {
    paddingBottom: rh(Spacing.large2),
  },
  roundsView: {
    marginRight: Spacing.small3,
    paddingHorizontal: Spacing.small4,
    paddingBottom: Spacing.medium2,
  },
  roundsRow: {
    flexDirection: FlexDirection.row,
    marginTop: Spacing.xLarge2,
  },
  roundText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
  },
  roundInactive: {
    color: Color.aquaMarine1,
  },
  roundActive: {
    color: Color.white,
  },
  bottomBorder: {
    borderBottomWidth: BorderWidth.extraSmall3,
    borderBottomColor: Color.white,
  },
  backRoundButton: {
    alignSelf: Alignment.flex_end,
    marginTop: Spacing.large2,
  },
  poolDesTextStyle: {
    marginVertical: Spacing.large3,
  },
  absoluteLoaderView: {
    position: Position.absolute,
    height: Percentages.hundred,
    width: Percentages.hundred,
    zIndex: CountInt.count1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  completeButtonStyle: {
    position: Position.absolute,
    bottom: Spacing.small2,
    alignSelf: Alignment.center,
  },
  whatWouldYouTextStyle: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
  },
  completeAndPlayOffBtn: {
    marginBottom: Spacing.xxSmall,
  },
  matchesListContentContainer: {
    paddingBottom: rh(Spacing.large2),
  },
  indicatorBackground: {
    backgroundColor: Color.jetBlack,
  },
  parentContainer: {
    flex: Flex.flex1,
    backgroundColor: Color.jetBlack,
  },
  poolHeaderStyles: {
    borderBottomWidth: BorderWidth.small1,
    borderBottomColor: Color.aquaMarine1,
  },
  startMatchesButton: {
    marginTop: Spacing.large3,
  },
  groupCreatedMatchesText: {
    padding: Spacing.medium4,
    borderRadius: BorderRadius.medium4,
    backgroundColor: Color.greyDark,
    marginTop: Spacing.medium4,
  },
});
