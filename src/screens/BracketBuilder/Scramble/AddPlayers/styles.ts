import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Position,
  Spacing,
} from '@constants/common';
import { rh, rw } from '@utils/commonUtils';

export const styles = StyleSheet.create({
  safeAreaContainer: {
    backgroundColor: Color.black,
  },
  container: {
    flex: Spacing.xSmall1,
    paddingHorizontal: rw(Spacing.large3),
    marginTop: rh(Spacing.small2),
  },
  setLoc: {
    marginBottom: Spacing.small4,
  },
  setDesc: {
    marginVertical: Spacing.medium2,
  },
  footerBg: {
    height: Spacing.xxxxLarge3,
  },
  footerStyle: {
    backgroundColor: Color.transparent,
  },
  playersContainer: {
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    paddingVertical: Spacing.large2,
    paddingHorizontal: Spacing.large2,
    marginTop: Spacing.medium1,
  },
  addFriend: {
    marginVertical: Spacing.small5,
  },
  userRattingText: {
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.workSansMedium,
    color: Color.black,
  },
  playerNameStyle: {
    fontSize: FontSizes.fontMedium5,
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    marginLeft: Spacing.xLarge2,
  },
  rowSpaceBetween: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    marginVertical: Spacing.medium1,
  },
  rowCenter: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  userIcon: {
    height: Spacing.xLarge1,
    width: Spacing.xLarge1,
    borderRadius: BorderRadius.large50,
  },
  ratingView: {
    position: Position.absolute,
    paddingHorizontal: Spacing.small5,
    backgroundColor: Color.arcticLime,
    borderRadius: BorderRadius.medium1,
    left: Spacing.large1,
    borderWidth: BorderWidth.small1,
    borderColor: Color.black,
    bottom: Spacing.xxSmall,
  },
  cardsContainer: {
    marginTop: Spacing.medium1,
  },
  selectedPlayerNameStyle: {
    fontSize: FontSizes.fontMedium5,
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    marginLeft: Spacing.large1,
  },
  selectedPlayerView: {
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    paddingHorizontal: Spacing.medium4,
    marginVertical: Spacing.small4,
  },
  crossIconStyle: {
    height: Spacing.large3,
    width: Spacing.large3,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
});
