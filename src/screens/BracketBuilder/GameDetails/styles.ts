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
  Height,
  Percentages,
  Position,
  Spacing,
  Width,
  windowWidth,
  zIndex,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import { Overflow } from '@enums/ENUM';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rh, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createGameInfoStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    commonSafeArea: {
      backgroundColor: theme.colors.background,
      flex: Flex.flex1,
    },
    renderTabsWrapper: {
      paddingHorizontal: rw(Spacing.medium4),
    },
    leaderBoardContainer: {
      paddingHorizontal: Spacing.xxSmall,
    },
    closeIcon: {
      padding: Spacing.small2,
      marginVertical: Spacing.small4,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    iconWrapper: {
      flex: Flex.flexPoint1,
    },
    headerTextStyle: {
      flex: Flex.flex1,
      alignItems: Alignment.center,
    },
    headerTitleText: {
      textAlign: Alignment.center,
    },
    parentContainer: {
      flex: Flex.flex1,
      backgroundColor: Color.homeBackground,
    },
    backTitleStyle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
    },
    userAndGameNameContainer: {
      backgroundColor: theme.colors.background,
      padding: Spacing.medium2,
      paddingTop: Spacing.large3,
    },
    inviterUserWrapper: {
      marginBottom: Spacing.medium2,
    },
    inviterUserImage: {
      height: Dimension.xSmall3,
      width: Dimension.xSmall3,
      borderRadius: Dimension.xSmall3 / Spacing.small1,
      borderWidth: BorderWidth.small1,
      borderColor: Color.white,
      marginRight: rw(Spacing.medium2),
    },
    inviterNameText: {
      width: Percentages.percent75,
    },
    goToGameDayButton: {
      marginTop: Spacing.large3,
      alignSelf: Alignment.center,
      borderWidth: BorderWidth.small1,
      borderColor: Color.white,
    },
    gameDayDateWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.large3,
      justifyContent: Alignment.center,
    },
    gameDayDateButton: {
      marginHorizontal: Spacing.medium1,
      height: Dimension.xSmall4,
    },
    separatorLine: {
      height: Height.height1,
      width: Percentages.percent90,
      alignSelf: Alignment.center,
      backgroundColor: Color.tabUnselected,
      marginVertical: Spacing.large3,
    },
    buttonRowWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.medium2,
      justifyContent: Alignment.space_between,
    },
    inviteContainer: {
      marginHorizontal: Spacing.medium4,
      marginVertical: Spacing.medium4,
    },
    inviteButtonTextStyle: {
      marginLeft: Spacing.small3,
    },
    contentTextStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      lineHeight: Spacing.large3,
      marginBottom: Spacing.small2,
    },
    alertBoxContainer: {
      width: Percentages.percent85,
    },
    alertModalButtonWrapper: {
      flexDirection: FlexDirection.rowReverse,
    },
    userStatusRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      padding: Spacing.medium2,
      backgroundColor: theme.colors.courtCardBG,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      borderRadius: BorderRadius.medium2,
      marginVertical: Spacing.medium4,
    },
    userProfilePicture: {
      height: Dimension.medium2,
      width: Dimension.medium2,
      borderRadius: Dimension.medium2 / Spacing.small1,
      borderWidth: BorderWidth.small1,
      borderColor: Color.iris,
      overflow: Overflow.HIDDEN,
      marginRight: Spacing.medium2,
    },
    profileImageStyle: {
      height: Percentages.hundred,
      width: Percentages.hundred,
    },
    updateButton: {
      height: Dimension.xSmall4,
    },
    useNameWrapper: {
      flex: Flex.flex1,
    },
    userNameTextStyle: {
      lineHeight: Spacing.large3,
    },
    userStatusTextStyle: {
      lineHeight: Spacing.large2,
    },
    gameDayTextTitleStyle: {
      marginLeft: Spacing.small3,
      fontSize: FontSizes.fontMedium1,
    },
    updateSheetContainer: {
      paddingHorizontal: Spacing.xxSmall,
    },
    updateSheetHeader: {
      paddingHorizontal: Spacing.medium4,
      paddingVertical: Spacing.medium2,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      backgroundColor: Color.chineseBlack,
      marginBottom: Spacing.large3,
    },
    sheetContentWrapper: {
      paddingHorizontal: Spacing.large3,
      paddingBottom: Spacing.large3,
    },
    sheetButtonRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.xxxxLarge3,
      justifyContent: Alignment.space_between,
      marginBottom: Spacing.large3,
    },
    nextGameDayText: {
      marginTop: Spacing.large3,
    },
    rowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.flex_start,
      justifyContent: Alignment.space_between,
    },
    statusButtonRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.large3,
      justifyContent: Alignment.space_between,
    },
    inviteAcceptButtonContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.xxxLarge5,
      justifyContent: Alignment.space_between,
      marginBottom: Spacing.large3,
    },
    currentGameDayFullText: {
      marginTop: Spacing.medium4,
    },
    marginTopLarge2: {
      marginTop: Spacing.large2,
    },
    statusUpdateOption: {
      marginTop: Spacing.large3,
    },
    scrollContainerStyle: {
      paddingBottom: rh(Spacing.xxxxLarge2),
    },
    goToGameDayTextStyle: {
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.large3,
    },
    absoluteIndicator: {
      position: Position.absolute,
      height: Percentages.hundred,
      width: Percentages.hundred,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: Color.rgbaBlack,
      zIndex: CountInt.count1,
    },
    trashIconBg: {
      backgroundColor: Color.arcticLime,
      height: Dimension.xSmall3,
      width: Dimension.xSmall3,
      borderRadius: Dimension.xSmall3 / CountInt.count2,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      marginLeft: Spacing.medium4,
    },
    isPublicPrivateText: {
      position: Position.absolute,
      right: Spacing.xxSmall,
      top: Spacing.xxSmall,
    },
    gameDayPassedText: {
      fontFamily: Fonts.interRegular,
    },
    shareIconBG: {
      backgroundColor: theme.colors.primary,
      height: Dimension.xSmall2,
      width: Dimension.xSmall2,
      borderRadius: BorderRadius.medium3,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      marginHorizontal: Spacing.medium1,
      marginRight: Spacing.medium4,
    },
    locationNameText: {
      width: Percentages.percent88,
      marginTop: Spacing.small2,
    },
    rowButtonContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      marginTop: Spacing.medium4,
      marginBottom: Spacing.small4,
    },
    inviteTitleText: {
      marginLeft: Spacing.small2,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large2,
      fontSize: FontSizes.fontSmall4,
      color: theme.colors.text,
    },
    organizePlayContainer: {
      marginTop: Spacing.medium4,
      borderRadius: BorderRadius.medium2,
      padding: Spacing.medium2,
      backgroundColor: theme.colors.primary,
      marginHorizontal: Spacing.medium4,
    },
    organizePlayTextWrapper: {
      width: Percentages.percent80,
    },
    rightArrowBackground: {
      backgroundColor: theme.colors.background,
      height: Dimension.xSmall2,
      width: Dimension.xSmall2,
      borderRadius: BorderRadius.medium3,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    absoluteOptions: {
      right: rw(Spacing.large1),
      top: isiOS ? Spacing.xxxxLarge2 : Spacing.xxxLarge4,
      width: rw(Width.width180),
    },
    addButtonTitleStyle: {
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large2,
      fontSize: FontSizes.fontSmall4,
    },
    absoluteModalView: {
      position: Position.absolute,
      top: CountInt.count0,
      left: CountInt.count0,
      right: CountInt.count0,
      bottom: CountInt.count0,
      zIndex: zIndex.zIndex1000,
    },
    buttonStyle: {
      height: rw(Spacing.xLarge4),
    },
    addButtonStyle: {
      height: rw(Spacing.xxLarge1),
    },
    rowFlex: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
    },
    headerLeftRowIconContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    iconBg: {
      borderRadius: BorderRadius.extraLarge,
      backgroundColor: theme.colors.primary,
      padding: Spacing.small2,
    },
    cancelledGameContainer: {
      backgroundColor: Color.extraLightRed,
      borderRadius: BorderRadius.medium2,
      padding: Spacing.medium4,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      marginTop: Spacing.xLarge1,
    },
    pausedGameContainer: {
      backgroundColor: Color.extraLightOrange,
      borderRadius: BorderRadius.medium2,
      padding: Spacing.medium4,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      marginTop: Spacing.xLarge1,
    },
  });
