import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Percentages,
  Position,
  Spacing,
  Width,
  zIndex,
} from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { rf, rh, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const bracketBuilderStyles = StyleSheet.create({
  safeArea: {
    backgroundColor: Color.chineseBlack,
  },
  wrapper: {
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.large3,
  },
  featureText: {
    paddingVertical:Spacing.large3,
    fontWeight: FontWeight.medium,
    lineHeight:Height.height40
  },
  descriptionText: {
    padding: Spacing.large3,
    backgroundColor: Color.greyDark,
  },
  saperatorHeight:{height: Height.height14},

  bottomsheetView: {
    justifyContent: Alignment.flex_end,
    alignItems: Alignment.center,
  },
  myGameContainer: {
    flex: Spacing.xSmall1,
    paddingHorizontal: rw(Spacing.large3),
  },
  myGamesTitle: {
    fontWeight: FontWeight.medium,
  },
  switchHeaderTab: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingVertical: Spacing.small3,
    justifyContent: Alignment.space_around,
    marginBottom: rh(Spacing.medium1),
  },
  switchButtonTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: rf(FontSizes.fontLarge2),
    fontWeight: FontWeight.medium,
  },
  switchButtonStyle: {
    paddingVertical: Spacing.small4,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  selectedTab: {
    borderBottomColor: Color.aquaMarine1,
    borderBottomWidth: BorderWidth.extraSmall3,
  },
  countText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: rf(FontSizes.fontSmall2),
    fontWeight: FontWeight.medium,
  },
  countBackground: {
    borderRadius: rw(Spacing.large2) / Spacing.small1,
    height: rw(Spacing.large2),
    width: rw(Spacing.large2),
    backgroundColor: Color.greyDark,
    marginLeft: rw(Spacing.medium1),
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  gameCard: {
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    paddingVertical: Spacing.medium4,
    paddingLeft: rw(Spacing.large2),
    paddingRight: rw(Spacing.medium2),
    marginBottom: rh(Spacing.small4),
  },
  gameTitleRowContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    zIndex: zIndex.zIndex1,
  },
  centerDot: {
    height: rw(Height.height5),
    width: rw(Width.width5),
    borderRadius: rw(Width.width5) / Spacing.small1,
    backgroundColor: Color.arcticLime,
    marginHorizontal: Spacing.medium1,
  },
  playersRowContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  gameCardPlayersText: {
    marginLeft: rw(Spacing.small2),
  },
  ageAndLevelTextWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginVertical: Spacing.medium2,
  },
  inviteCardTitleText: {
    marginBottom: Spacing.large1,
  },
  noGamesText: {
    fontWeight: FontWeight.medium,
    marginBottom: rh(Spacing.medium2),
  },
  cardStyle: {
    marginBottom: rh(Spacing.small4),
  },
  absoluteOptionContainer: {
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.small4,
    paddingVertical: rw(Spacing.small2),
    position: Position.absolute,
    right: rw(Spacing.small3),
    ...globalStyles.shadow,
    top: rh(Spacing.medium2),
    width: rw(Width.width180),
  },
  optionsButtonStyle: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    height: rw(Height.height33),
    paddingHorizontal: rw(Spacing.medium4),
  },
  absoluteOptionsTitle: {
    fontWeight: FontWeight.medium,
  },
  itemLineSeparator: {
    height: Height.height1,
    width: Percentages.hundred,
    backgroundColor: Color.dimGray,
  },
  popupLitContainerStyle: {
    padding: Spacing.xxSmall,
  },
  listHeaderContainerStyle: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.large3,
    paddingHorizontal: Spacing.medium4,
    backgroundColor: Color.greyDark,
    marginBottom: Spacing.large2,
    borderTopLeftRadius: BorderRadius.large2,
    borderTopRightRadius: BorderRadius.large2,
  },
  popupHeaderCrossIcon: {
    padding: Spacing.small1,
  },
  renderItemStyle: { paddingHorizontal: rw(Spacing.large2) },
});

export const inviteCardStyles = StyleSheet.create({
  inviterUserWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginBottom: rh(Spacing.small4),
  },
  inviterUserImage: {
    height: rw(Dimension.xSmall3),
    width: rw(Dimension.xSmall3),
    borderRadius: rw(Dimension.xSmall3) / Spacing.small1,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    marginRight: rw(Spacing.medium2),
  },
  inviterNameText: {
    fontWeight: FontWeight.medium,
    lineHeight: Spacing.large3,
    marginBottom: Spacing.small2,
  },
  buttonRowContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    marginTop: rh(Spacing.medium1),
  },
  buttonDecline: {
    backgroundColor: Color.transparent,
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
  },
  declineButtonTitle: {
    color: Color.white,
    fontWeight: FontWeight.medium,
    marginLeft: rw(Spacing.small3),
  },
  accecptButtonTitleStyle: {
    marginLeft: rw(Spacing.small3),
  },
});

export const createAndPlayStyles = StyleSheet.create({
  safeArea: {
    backgroundColor: Color.chineseBlack,
  },
  container: {
    flex: Spacing.xSmall1,
    paddingHorizontal: rw(Spacing.large3),
  },
  playNowText: {
    marginTop: Spacing.large3,
    fontWeight: FontWeight.medium,
  },
  enterTheDetailsText: {
    marginTop: Spacing.large2,
    fontWeight: FontWeight.medium,
  },
  eventNameInput: {
    marginTop: Spacing.large2,
  },
  eventInputStyle: {
    marginTop: Spacing.small4,
  },
  pickerDropdownStyle: {
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.small4,
    marginTop: Spacing.small1,
  },
  pickerListContainer: {
    backgroundColor: Color.greyDark,
  },
  toggleContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    marginVertical: Spacing.small2,
    paddingVertical: Spacing.large1,
  },
  toggleText: {
    fontFamily: Fonts.workSansMedium,
  },
  addLocationWrapper: {
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: rw(Spacing.medium4),
    paddingVertical: rw(Spacing.small4),
    marginTop: Spacing.large2,
  },
  profileEdit: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: Color.arcticLime,
    width: Spacing.xLarge3,
    height: Spacing.xLarge3,
    borderRadius: Spacing.xLarge3 / Spacing.small1,
  },
  buttonWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    marginTop: rh(Spacing.large3),
    marginBottom: Spacing.medium1,
  },
  valueTextWrapper: {
    flex: Spacing.xSmall1,
    marginHorizontal: rw(Spacing.medium4),
  },
  toggleOptionWrapper: {
    marginTop: rw(Spacing.large2),
  },
  locationListContainer: {
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.medium4,
  },
  locationBottomSheet: {
    height: Percentages.percent90,
    padding: Spacing.xxSmall,
  },
});
