import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  CountInt,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Percentages,
  Position,
  Radius,
  Spacing,
  Thickness,
  Width,
  zIndex,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import globalStyles from '@styles/globalStyles';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rf, rh, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeArea: {
      paddingTop: Spacing.xxSmall,
    },
    wrapper: {
      flex: Spacing.xSmall1,
      paddingHorizontal: Spacing.large3,
    },
    featureText: {
      paddingVertical: Spacing.large3,
      fontWeight: FontWeight.medium,
      lineHeight: Height.height40,
    },
    backPosition: {
      position: Position.absolute,
      top: Spacing.medium4,
    },
    greetingContainer: {
      position: Position.absolute,
      bottom: Spacing.medium4,
      zIndex: zIndex.zIndex1,
    },
    imageContainer: {
      alignSelf: Alignment.flex_end,
    },
    descriptionText: {
      padding: Spacing.medium4,
      backgroundColor: Color.greyDark,
      borderRadius: BorderRadius.medium4,
    },
    saperatorHeight: { height: Height.height14 },

    bottomsheetView: {
      justifyContent: Alignment.flex_end,
      alignItems: Alignment.center,
    },
    myGameContainer: {
      flex: Spacing.xSmall1,
      paddingHorizontal: Spacing.medium4,
    },
    flex1: {
      flex: Flex.flex1,
    },
    myGamesTitle: {
      fontWeight: FontWeight.medium,
    },
    switchHeaderTab: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingVertical: Spacing.small3,
      justifyContent: Alignment.space_around,
      marginBottom: rw(Spacing.medium1),
    },
    switchButtonTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
    },
    switchButtonStyle: {
      paddingVertical: Spacing.small4,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    tabSize: {
      width: Percentages.percent50,
      alignItems: Alignment.center,
      borderBottomWidth: BorderWidth.small1,
      borderColor: theme?.dark ? Color.aquaMarine1 : Color.lightGrey2,
      paddingBottom: Spacing.small4,
    },
    selectedTab: {
      borderBottomColor: theme.colors.borderWhite,
      borderBottomWidth: BorderWidth.extraSmall3,
    },
    countText: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall4,
    },
    countBackground: {
      borderRadius: rw(Spacing.large2) / Spacing.small1,
      height: rw(Spacing.large2),
      width: rw(Spacing.large2),
      backgroundColor: theme?.dark ? Color.greyDark : Color.lightGray,
      marginLeft: rw(Spacing.medium1),
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    inviteCardTitleText: {
      marginBottom: Spacing.large1,
    },
    noGamesText: {
      fontWeight: FontWeight.medium,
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
      paddingHorizontal: Spacing.xxSmall,
      height: Percentages.hundred,
    },
    listHeaderContainerStyle: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingVertical: Spacing.large3,
      paddingHorizontal: Spacing.medium4,
      backgroundColor: Color.greyDark,
      marginBottom: Spacing.large3,
      borderTopLeftRadius: BorderRadius.large2,
      borderTopRightRadius: BorderRadius.large2,
    },
    popupHeaderCrossIcon: {
      padding: Spacing.small2,
    },
    topButtonRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      marginBottom: rw(Spacing.large2),
    },
    pickDateButtonTextStyle: {
      marginLeft: rw(Spacing.medium1),
    },
    calendarModal: {
      backgroundColor: Color.transparentBlack80Percent,
      height: Percentages.hundred,
      width: Percentages.hundred,
      paddingHorizontal: Spacing.large2,
      justifyContent: Alignment.center,
    },
    dateTextContainer: {
      paddingVertical: Spacing.medium1,
      marginBottom: Spacing.medium1,
      borderBottomWidth: BorderWidth.borderWidth2,
      borderColor: Color.borderColor,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
    },
    calendarStyle: {
      borderRadius: BorderRadius.small4,
      backgroundColor: Color.chineseBlack,
      padding: Spacing.small2,
      overflow: Overflow.HIDDEN,
    },
    crossIconbutton: {
      alignSelf: Alignment.flex_end,
      padding: Spacing.small2,
      marginBottom: Spacing.small4,
    },
    popupContainerStyle: {
      paddingBottom: rh(Spacing.xxxLarge4),
    },
    paddingBottomLarge2: {
      paddingBottom: rh(Spacing.large2),
    },
    childContainer: {
      paddingHorizontal: rw(Spacing.large2),
    },
    leaderBoardContainer: {
      paddingHorizontal: Spacing.xxSmall,
    },
    headerContainerStyle: {
      paddingHorizontal: Spacing.medium4,
    },
    absoluteIconWrapper: {
      flex: Flex.flexPoint2,
      alignItems: Alignment.flex_end,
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
    topHeaderWidth: {
      marginHorizontal: rw(Spacing.medium4),
    },
    cardContainerStyle: {
      paddingTop: Spacing.medium1,
      paddingVertical: Spacing.large2,
      paddingBottom: Spacing.xxxxLarge3,
    },
    width90Percentage: {
      width: Percentages.percent90,
    },
  });

export const inviteCardStyless = (
  theme: typeof DarkTheme | typeof LightTheme,
) =>
  StyleSheet.create({
    inviterUserWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    inviterUserImage: {
      height: rw(Dimension.xSmall3),
      width: rw(Dimension.xSmall3),
      borderRadius: rw(Dimension.xSmall3) / Spacing.small1,
      borderWidth: BorderWidth.small1,
      borderColor: Color.white,
      marginRight: rw(Spacing.medium2),
    },
    organiserContainer: {
      flex: Flex.flex1,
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
      marginTop: rh(Spacing.small3),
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
    cardBottom: {
      backgroundColor: theme.dark ? Color.borderColor : Color.textLight,
      paddingHorizontal: Spacing.medium4,
      flexDirection: FlexDirection.row,
      paddingVertical: Spacing.small4,
      borderBottomLeftRadius: Spacing.medium4,
      borderBottomRightRadius: Spacing.medium4,
      alignItems: Alignment.center,
    },
    leftAuto: {
      marginLeft: Alignment.auto,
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
  },
  enterTheDetailsText: {
    marginTop: Spacing.large2,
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
    borderWidth: BorderWidth.small1,
    borderColor: Color.shadowGray,
    borderRadius: BorderRadius.medium2,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium4,
    paddingVertical: Spacing.medium1,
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
    paddingHorizontal: rw(Spacing.large3),
    paddingVertical: rw(Spacing.small2),
  },
  valueTextWrapper: {
    flex: Spacing.xSmall1,
    marginHorizontal: rw(Spacing.medium1),
  },
  toggleOptionWrapper: {
    marginTop: rw(Spacing.large2),
  },
  locationListContainer: {
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.medium4,
  },
  locationBottomSheet: {
    height: Percentages.percent92,
    paddingHorizontal: Spacing.xxSmall,
  },
  willBeReplacedText: {
    textAlign: Alignment.center,
    fontWeight: FontWeight.medium,
    marginVertical: rw(Spacing.small2),
  },
  toggleWrapper: {
    flex: Flex.flexPoint2,
    alignItems: Alignment.flex_end,
  },
  innerInputStyle: {
    marginTop: Spacing.small3,
    borderWidth: BorderWidth.small1,
    borderColor: Color.shadowGray,
    paddingHorizontal: Spacing.large2,
    borderRadius: BorderRadius.medium2,
    height: Spacing.xxxLarge3,
  },
  inputStyle: {
    borderBottomWidth: BorderWidth.extraSmall,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.interRegular,
  },
  placeholderStyle: {
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.interRegular,
  },
  dropDownStyle: {
    height: Spacing.xxxLarge4,
    borderBottomColor: Color.dimGray,
    borderBottomWidth: BorderWidth.small1,
    borderWidth: BorderWidth.small1,
    borderColor: Color.shadowGray,
    paddingHorizontal: Spacing.large2,
    borderRadius: BorderRadius.medium2,
  },
  label: {
    marginBottom: Spacing.medium1,
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
    marginTop: Spacing.large2,
  },
  notAcceptBtnContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    marginVertical: Spacing.medium4,
  },
  calendarIconBg: {
    height: Dimension.xSmall3,
    width: Dimension.xSmall3,
    borderRadius: Dimension.xSmall3 / CountInt.count2,
    backgroundColor: Color.lightGrey,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  popupHeaderCrossIcon: {
    padding: Spacing.small2,
  },
  listHeaderContainerStyle: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.large3,
    paddingHorizontal: Spacing.medium4,
    backgroundColor: Color.greyDark,
    marginBottom: Spacing.large3,
    borderTopLeftRadius: BorderRadius.large2,
    borderTopRightRadius: BorderRadius.large2,
  },
});

export const createStyles2 = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    gameCardContainer: {
      backgroundColor: theme.colors.background,
      marginBottom: rh(Spacing.small4),
      borderRadius: BorderRadius.medium4,
      borderWidth: BorderWidth.small1,
      borderColor: Color.borderColor,
    },
    gameCard: {
      backgroundColor: Color.greyDark,
      borderRadius: BorderRadius.medium4,
      paddingVertical: Spacing.medium4,
      paddingLeft: rw(Spacing.large2),
      paddingRight: rw(Spacing.medium2),
      marginBottom: rh(Spacing.small4),
    },
    inviteGameCard: {
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.medium4,
      paddingVertical: Spacing.medium4,
      paddingLeft: rw(Spacing.large2),
      paddingRight: rw(Spacing.medium2),
    },
    zIndex1: {
      zIndex: zIndex.zIndex1,
    },
    centerDot: {
      height: rw(Height.height5),
      width: rw(Width.width5),
      borderRadius: rw(Width.width5) / Spacing.small1,
      backgroundColor: Color.arcticLime,
      marginHorizontal: Spacing.medium1,
    },
    ageAndLevelTextWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginBottom: rw(Spacing.small4),
    },
    playersRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginBottom: rw(Spacing.medium2),
    },
    gameCardPlayersText: {
      marginLeft: rw(Spacing.small2),
    },
    dateTextRowWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: rw(Spacing.medium2),
      marginBottom: rw(Spacing.small4),
    },
    calendarIconStyle: {
      marginRight: rw(Spacing.small2),
    },
    locationIconStyle: {
      marginRight: rw(Spacing.small2),
      right: rw(Spacing.small1),
    },
    listEmptyContainer: {
      backgroundColor: theme?.dark ? Color.greyDark : Color.lightGray,
      justifyContent: Alignment.center,
      padding: rw(Spacing.medium4),
      borderRadius: BorderRadius.medium4,
    },
    locationTextWidth: {
      width: Percentages.percent95,
    },
    verticalDotsWrapper: {
      padding: Spacing.small2,
    },
    nameWidth: {
      width: Percentages.percent90,
    },
    marginTopMedium1: {
      marginTop: Spacing.medium1,
    },
    myGamePlayersRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
    },
    rowFlexContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    gameTitleRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
  });

export const recordYourGameStyles = StyleSheet.create({
  container: {
    flex: Spacing.xSmall1,
    paddingHorizontal: rw(Spacing.large3),
  },
  recordYourGamesText: {
    marginTop: Spacing.medium1,
    fontWeight: FontWeight.medium,
    marginBottom: rw(Spacing.large3),
    textAlign: Alignment.center,
  },
  addMatchButtonTextStyle: {
    marginRight: rw(Spacing.medium1),
  },
  addMatchButton: {
    marginBottom: rw(Spacing.large3),
  },
  dragViewContainer: {
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    paddingHorizontal: rw(Spacing.medium2),
    paddingVertical: rw(Spacing.large3),
    marginTop: rw(Spacing.medium4),
    marginBottom: rw(Spacing.small4),
    flexDirection: FlexDirection.row,
    flexWrap: FlexDirection.wrap,
    justifyContent: Alignment.space_between,
  },
  playerDragCard: {
    backgroundColor: Color.borderColor,
    borderRadius: BorderRadius.small4,
    alignItems: Alignment.center,
    paddingTop: rw(Spacing.small4),
    paddingBottom: rw(Spacing.small2),
    width: rw(Dimension.xxxLarge4),
    marginTop: rw(Spacing.small4),
    flexDirection: FlexDirection.row,
  },
  fixedPlayerCard: {
    backgroundColor: Color.transparent,
  },
  playerNameText: {
    marginTop: rw(Spacing.small2),
    width: Percentages.percent60,
    textAlign: Alignment.center,
  },
  numColumnStyle: {
    justifyContent: Alignment.space_between,
  },
  playerInfoWrapper: {
    alignItems: Alignment.center,
  },
  moveOverCard: {
    borderWidth: BorderWidth.extraSmall2,
    borderColor: Color.arcticLime,
  },
  crossIcon: {
    alignSelf: Alignment.flex_end,
    padding: rw(Spacing.small2),
  },
  completeAllMatchesButton: {
    position: Position.absolute,
    bottom: rh(Spacing.small2),
    alignSelf: Alignment.center,
  },
  scoreCardListContainer: {
    paddingBottom: rh(Spacing.medium4),
  },
});

export const createEditableScoreCardStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    cardContainer: {
      paddingHorizontal: rw(Spacing.medium2),
      paddingVertical: rw(Spacing.medium4),
      borderRadius: BorderRadius.medium4,
      backgroundColor: theme.colors.cardBackground,
      width: Percentages.hundred,
      marginBottom: rw(Spacing.large3),
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
    },
    deleteIconButton: {
      alignSelf: Alignment.flex_end,
      padding: Spacing.small1,
    },
    bestOfPickerButton: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.primary,
      height: null,
      paddingHorizontal: Spacing.large2,
      paddingVertical: rw(Spacing.small2),
      marginBottom: Spacing.medium4,
      width: Percentages.percent65,
      alignSelf: Alignment.center,
      borderRadius: BorderRadius.medium4,
      borderBottomColor: theme.colors.primary,
    },
    bestOfPickerButtonText: {
      marginRight: rw(Spacing.medium1),
      color: Color.white,
    },
    rowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    firstTeamWrapper: {
      flex: Flex.flexPoint5,
      alignItems: Alignment.center,
    },
    secondTeamWrapper: {
      flex: Flex.flexPoint5,
      alignItems: Alignment.center,
    },
    gameScoreWrapper: {
      flex: Flex.flex1,
      alignItems: Alignment.center,
    },
    playerProfileStyle: {
      height: Percentages.hundred,
      width: Percentages.hundred,
    },
    addPlayerButtonBackground: {
      height: Dimension.medium3,
      width: Dimension.medium3,
      borderRadius: Dimension.medium3 / Radius.radius2,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.primary,
      marginBottom: rw(Spacing.small1),
    },
    playerMarginStyle: {
      marginBottom: rw(Spacing.small4),
    },
    addPlayerWrapper: {
      alignItems: Alignment.center,
    },
    singleRoundInputWrapper: {
      borderRadius: BorderRadius.medium1,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.primary,
      width: rw(Dimension.medium3),
      height: rw(Dimension.xLarge2),
    },
    singleRoundInputStyle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontLarge2,
      color: theme.colors.buttonTitle,
      paddingVertical: Spacing.xxSmall,
      height: Percentages.hundred,
      width: Percentages.hundred,
      textAlign: Alignment.center,
      borderRadius: BorderRadius.medium1,
    },
    dashTextStyle: {
      marginHorizontal: rw(Spacing.small1),
      fontWeight: FontWeight.medium,
    },
    multipleRoundInputWrapper: {
      backgroundColor: Color.transparent,
      padding: rw(Spacing.medium1),
      borderRadius: BorderRadius.small3,
      height: Percentages.hundred,
    },
    multipleRoundInputStyle: {
      color: theme.colors.text,
      height: rw(Height.height40),
      textAlign: Alignment.center,
      width: Width.width60,
      fontSize: FontSizes.fontLarge2,
      fontFamily: Fonts.workSansSemiBold,
      lineHeight: Spacing.xLarge3,
    },
    multipleScoreBoxStyle: {
      borderColor: theme.colors.borderLine,
      borderWidth: BorderWidth.small1,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      borderRadius: BorderRadius.small3,
      marginBottom: rw(Spacing.small4),
      height: rw(Spacing.xxLarge3),
      justifyContent: Alignment.center,
      backgroundColor: theme.colors.background,
    },
    singleScoreStyle: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    mainScoreAbsoluteStyle: {
      position: Position.absolute,
      flexDirection: FlexDirection.row,
      alignSelf: Alignment.center,
      alignItems: Alignment.center,
      top: -rw(Spacing.xLarge2),
    },
    absoluteStyles: {
      marginTop: rw(Spacing.xLarge2),
    },
    pickerListContainer: {
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.medium2,
      borderColor: theme.colors.primary,
      maxHeight: Height.height250,
    },
    listItemContainer: {
      backgroundColor: theme.colors.background,
      paddingHorizontal: Spacing.large2,
    },
    selectedRoundOptionText: {
      fontSize: FontSizes.fontMedium1,
      fontWeight: FontWeight.medium,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
      textAlign: Alignment.center,
    },
    selectedPickerRoundOptionText: {
      fontSize: FontSizes.fontMedium1,
      fontWeight: FontWeight.medium,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
    },
    dottedLines: {
      height: rw(Dimension.xxxSmall1),
      width: rw(Dimension.xxxSmall1),
      borderRadius: rw(Dimension.xxxSmall1) / Spacing.small1,
      backgroundColor: Color.aquaMarine1,
      marginBottom: rw(Spacing.small2),
    },
    dottedCircleWrapper: {
      alignSelf: Alignment.center,
      marginLeft: rw(Spacing.small3),
    },
    singlePlayerMargin: {
      marginBottom: Spacing.xxSmall,
    },
    playerProfileAndTexrStyle: {
      alignItems: Alignment.center,
      flex: Flex.flex1,
    },
    inCorrectScore: {
      backgroundColor: Color.errorRed,
    },
    inCorrectInputScore: {
      color: Color.white,
      paddingVertical: Spacing.xxSmall,
    },
    multipleScoreInputError: {
      color: Color.errorRed,
    },
    multipleScoreInputAchieved: {
      color: theme.colors.scoreAchieve,
    },
    multipleScoreInputAchieveError: {
      color: Color.errorRed,
    },
    errorBorder: {
      borderColor: Color.errorRed,
    },
    playerNameText: {
      textAlign: Alignment.center,
      marginTop: Spacing.small2,
    },
    topLeftTextStyle: {
      alignSelf: Alignment.flex_start,
    },
    topRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      zIndex: zIndex.zIndex1000,
    },
    contentAlignment: {
      justifyContent: Alignment.flex_end,
    },
    absolutePickerDropDown: {
      paddingHorizontal: rw(Spacing.medium4),
      borderBottomWidth: Spacing.xxSmall,
      height: rw(Height.height33),
    },
    absolutePickerListContainer: {
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.medium2,
      height: rh(Spacing.xxxxLarge3),
      borderColor: theme.colors.borderLine,
    },
    playerProfileWrapper: {
      height: rw(Dimension.xSmall3),
      width: rw(Dimension.xSmall3),
      borderRadius: rw(Dimension.xSmall3) / Radius.radius2,
      borderWidth: BorderWidth.extraSmall1,
      borderColor: Color.iris,
      overflow: Overflow.HIDDEN,
    },
    gameCancelledStyle: {
      backgroundColor: Color.lightSilver,
    },
    scoreFormatText: {
      textAlign: Alignment.center,
      marginBottom: Spacing.medium2,
    },
    textMargins: {
      marginVertical: Spacing.large3,
    },
    placeHolderTextStyle: {
      fontSize: FontSizes.fontMedium1,
      color: Color.dimGray,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
    },
    itemLineSeparator: {
      height: Height.height2,
      width: Percentages.hundred,
      backgroundColor: theme.colors.deviderLine,
      marginTop: Spacing.medium2,
    },
    byePlayerRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.small4,
    },
    byePlayerSerialText: {
      width: Percentages.percent7,
    },
  });

export const createPlayerSearchModalStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    searchName: {
      fontSize: FontSizes.fontLarge2,
      fontWeight: FontWeight.medium,
      fontFamily: Fonts.workSansMedium,
    },
    friendsContainer: {
      paddingHorizontal: Spacing.medium4,
      flex: Dimension.xxxxSmall2,
      flexDirection: FlexDirection.column,
      justifyContent: Alignment.space_between,
    },
    inputContainer: {
      width: Percentages.percent80,
    },
    userInfoContainer: {
      gap: Flex.flex1,
      flex: Spacing.xSmall1,
    },
    username: {},
    searchUsername: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
    },
    userMobile: {
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.interRegular,
    },
    rattingView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    rattingText: {
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.interRegular,
      marginRight: Spacing.medium2,
      lineHeight: Spacing.large2,
    },
    cityDetail: {
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.interRegular,
      lineHeight: Spacing.large2,
    },
    userItemContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      paddingVertical: Spacing.medium2,
    },
    avatar: {
      height: Percentages.hundred,
      width: Percentages.hundred,
    },
    searchAvatar: {
      width: Spacing.xxxxLarge1,
      height: Spacing.xxxxLarge1,
      borderRadius: BorderRadius.large50,
      marginRight: Spacing.medium1,
    },
    safeAreaStyles: {
      flex: Flex.flex1,
      marginBottom: Spacing.small4,
    },
    headerTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
    },
    headerContainer: {
      backgroundColor: theme.colors.background,
    },
    subsPlayerStyle: {
      paddingRight: rw(Spacing.medium4),
      paddingLeft: rw(Spacing.medium2),
      borderRadius: BorderRadius.medium4,
      marginVertical: rw(Spacing.medium2),
      marginHorizontal: Spacing.medium4,
    },
    searchInput: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
      color: theme.colors.text,
    },
    emptyListContainer: {
      paddingVertical: Spacing.large3,
    },
    emptyListText: {
      fontSize: FontSizes.fontSmall5,
      color: Color.gray,
      fontFamily: Fonts.workSansMedium,
    },
    blackSubstitutionStyle: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.text,
      borderRadius: BorderRadius.medium4,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      marginVertical: rw(Spacing.large3),
      paddingLeft: rw(Spacing.medium2),
      paddingRight: rw(Spacing.medium4),
      paddingVertical: rw(Spacing.small4),
    },
    marginRightMedium1: {
      marginRight: Spacing.small5,
    },
    imageStyle: {
      borderWidth: Thickness.small2,
      borderColor: theme.colors.text,
      width: Spacing.xxLarge3,
      height: Spacing.xxLarge3,
      borderRadius: BorderRadius.large2,
      marginRight: Spacing.medium4,
      overflow: Overflow.HIDDEN,
    },
    inviteContainer: {
      backgroundColor: theme.colors.arcticLime,
      borderRadius: BorderRadius.extraLarge,
      alignItems: Alignment.center,
      paddingVertical: Spacing.small2,
      width: Width.width76,
    },
    invitedContainer: {
      borderRadius: BorderRadius.extraLarge,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.searchInputBackground,
      alignItems: Alignment.center,
      paddingVertical: Spacing.small2,
      width: Width.width76,
    },
    mobileNomContainer: {
      flexDirection: FlexDirection.row,
      marginTop: Spacing.spacing3,
    },
    marginTopS1: {
      marginTop: Spacing.small1,
    },
    addButtonText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.large3,
    },
    addButtonStyle: {
      height: Dimension.xSmall2,
      width: Dimension.xxLarge3,
    },
    absoluteView: {
      position: Position.absolute,
      height: Percentages.hundred,
      width: Percentages.hundred,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.transparentBlack80Percent,
      zIndex: CountInt.count1,
    },
    searchContainer: {
      paddingHorizontal: Spacing.medium4,
      borderRadius: Spacing.medium2,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      height: Spacing.xxxLarge3,
      alignItems: Alignment.center,
      marginTop: Spacing.small3,
      marginBottom: Spacing.medium4,
    },
    itemSeparatorStyle: {
      height: Spacing.xSmall1,
      width: Percentages.hundred,
      backgroundColor: theme.colors.borderLine,
    },
    flexFull: {
      flex: Flex.flex1,
    },
    continueButtonWrapper: {
      width: Percentages.hundred,
      alignSelf: Alignment.center,
      justifyContent: Alignment.center,
    },
    continueButton: {
      height: rh(Spacing.large2),
      marginBottom: rh(Spacing.medium3),
    },
    separator: {
      height: Spacing.xSmall1,
      backgroundColor: theme.colors.borderLine,
    },
  });

export const gameDayPopupStyles = StyleSheet.create({
  container: {
    padding: Spacing.xxSmall,
    height: Percentages.percent95,
    backgroundColor: Color.chineseBlack,
    flex: Flex.flex0,
  },
  topButtonRowContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingBottom: rw(Spacing.large3),
    alignSelf: Alignment.center,
  },
  childContainer: {
    paddingHorizontal: rw(Spacing.medium4),
    flex: Flex.flex1,
  },
  upcomingButton: {
    marginRight: rw(Spacing.medium4),
  },
  gameDatItemContainer: {
    borderRadius: BorderRadius.large4,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    paddingRight: rw(Spacing.medium4),
    paddingLeft: rw(Spacing.large2),
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingVertical: rw(Spacing.small4),
  },
  itemSeparator: {
    height: rw(Spacing.medium4),
    width: Percentages.hundred,
  },
  timeAndIconWrapper: {
    flex: Flex.flex1,
  },
  itemTimeText: {
    marginLeft: rw(Spacing.medium2),
  },
  todayGameDayStyle: {
    backgroundColor: Color.iris,
    borderColor: Color.iris,
  },
  paginationContainer: {
    height: rw(Dimension.xSmall4),
    width: rw(Dimension.xSmall4),
    borderRadius: rw(Dimension.xSmall4) / Spacing.small1,
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  paginationItemSeparatorStyle: {
    width: rw(Dimension.xxxSmall2),
  },
  horizontalListStyle: {
    marginTop: rw(Spacing.medium4),
    alignSelf: Alignment.center,
    paddingBottom: rw(Spacing.xLarge3),
  },
  paginationNumberContainer: {
    marginHorizontal: rw(Spacing.small4),
  },
  arrowRightButton: {
    marginLeft: rw(Spacing.small4),
  },
  arrowLeftButton: {
    marginRight: rw(Spacing.small4),
  },
  selectedPageNumberStyle: {
    backgroundColor: Color.iris,
    borderColor: Color.iris,
  },
  pageNumberText: {
    fontWeight: FontWeight.medium,
  },
  modalParentContainer: {
    justifyContent: Alignment.flex_end,
  },
  gameDayListWrapper: {
    flex: Flex.flex1,
  },
  iconWrapper: {
    flex: Flex.flexPoint2,
    alignItems: Alignment.flex_end,
  },
  listHeaderContainerStyle: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.large3,
    paddingHorizontal: Spacing.medium4,
    backgroundColor: Color.greyDark,
    marginBottom: Spacing.large3,
    borderTopLeftRadius: BorderRadius.large2,
    borderTopRightRadius: BorderRadius.large2,
  },
  popupHeaderCrossIcon: {
    padding: Spacing.small2,
  },
  listEmptyContainer: {
    backgroundColor: Color.lightGray,
    justifyContent: Alignment.center,
    padding: rw(Spacing.medium4),
    borderRadius: BorderRadius.medium4,
  },
  noGamesText: {
    fontWeight: FontWeight.medium,
  },
});

export const createSubPlayerModalStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    subPlayerStyle: {
      borderColor: theme.colors.primary,
      borderWidth: BorderWidth.small1,
      marginVertical: Spacing.xxSmall,
    },
    subPlayerModalHeader: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingVertical: Spacing.medium2,
      paddingHorizontal: Spacing.medium4,
      backgroundColor: theme.colors.locationBg,
      borderTopLeftRadius: BorderRadius.large4,
      borderTopRightRadius: BorderRadius.large4,
    },
    childContainer: {
      paddingHorizontal: rw(Spacing.medium4),
      paddingVertical: rw(Spacing.xLarge2),
      marginBottom: rh(Spacing.medium1),
      backgroundColor: theme.colors.background,
    },
    container: {
      paddingHorizontal: Spacing.xxSmall,
      backgroundColor: theme.colors.background,
      flex: Flex.flex0,
      flexGrow: Flex.flex0,
      borderTopLeftRadius: BorderRadius.large4,
      borderTopRightRadius: BorderRadius.large4,
    },
    selectedPlayerStyle: {
      borderWidth: BorderWidth.extraSmall,
    },
    popupHeaderCrossIcon: {
      padding: Spacing.small2,
    },
  });

export const leaderBoardStyles = StyleSheet.create({
  container: {
    flex: Flex.flex1,
  },
  headerRow: {
    flexDirection: FlexDirection.row,
    marginVertical: Spacing.medium2,
  },
  headerText: {
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.workSansMedium,
    lineHeight: Spacing.medium4,
  },
  row: {
    flexDirection: FlexDirection.row,
  },
  cellText: {
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.workSansMedium,
    lineHeight: Spacing.medium4,
    textAlign: Alignment.center,
  },
  borderStyle: {
    borderBottomWidth: BorderWidth.extraSmall2,
    borderRightWidth: BorderWidth.extraSmall2,
    borderColor: Color.textLight,
  },
  playerNameWrapper: {
    width: Dimension.dimension164,
    height: Spacing.xxxxLarge2,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  cellWrapper: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    minWidth: rw(Dimension.xSmall3),
  },
  numberCountText: {
    marginRight: Spacing.medium2,
  },
  profileStyle: {
    height: rw(Dimension.xSmall3),
    width: rw(Dimension.xSmall3),
    borderRadius: rw(Dimension.xSmall3) / CountInt.count2,
    borderWidth: BorderWidth.small1,
    borderColor: Color.iris,
    marginRight: Spacing.small4,
  },
  horizontalContainerStyle: {
    flexGrow: Flex.flex1,
  },
  cellPercentWrapper: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  cellPercentPointsWrapper: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium2,
  },
  playerDoublesProfileImage: {
    height: Dimension.xSmall1,
    width: Dimension.xSmall1,
    borderRadius: Dimension.xSmall1 / CountInt.count2,
  },
  partnerProfileImageStyle: {
    height: rw(Dimension.xSmall1),
    width: rw(Dimension.xSmall1),
    borderRadius: rw(Dimension.xSmall1) / CountInt.count2,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    marginRight: Spacing.small4,
  },
  playerImageNameContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    maxWidth: Dimension.dimension145
  },
  partnerImageNameContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    top: -Spacing.small1,
  },
  playerNameTextStyle: {
    width: Percentages.percent55,
  },
  nameWrapperWidth: {
    width: Dimension.dimension164,
  },
  completeButtonStyle: {
    position: Position.absolute,
    bottom: Spacing.large2,
    alignSelf: Alignment.center,
  },
  pointsListStyle: {
    flexGrow: Flex.flex1,
  },
  tableRowContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.flex_end,
  },
  tableNameColumn: {
    width: Dimension.dimension164,
    paddingVertical: Spacing.small5,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  doublesHeight: {
    height: Spacing.spacing88,
  },
  leaderBoardTable: {
    height: Percentages.hundred,
  },
});
