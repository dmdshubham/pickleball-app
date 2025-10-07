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
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import { Overflow } from '@enums/ENUM';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rh, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createRecordYourGameStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    safeArea: {
      backgroundColor: theme.colors.background,
    },
    container: {
      flex: Spacing.xSmall1,
      paddingHorizontal: Spacing.large3,
    },
    recordYourGamesText: {
      marginVertical: Spacing.medium4,
    },
    addMatchButtonTextStyle: {
      marginRight: rw(Spacing.medium1),
    },
    dragViewContainer: {
      backgroundColor: Color.utilGray,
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
      backgroundColor: Color.textLight,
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
      borderColor: theme.colors.primary,
    },
    crossIcon: {
      alignSelf: Alignment.flex_end,
      padding: rw(Spacing.small2),
    },
    completeAllMatchesButton: {
      marginVertical: Spacing.large3,
    },
    willBeReplacedText: {
      textAlign: Alignment.center,
      fontWeight: FontWeight.medium,
      marginVertical: rw(Spacing.small2),
    },
    dottedCircleWrapper: {
      alignSelf: Alignment.center,
      marginLeft: rw(Spacing.small3),
    },
    dottedLines: {
      height: rw(Dimension.xxxSmall1),
      width: rw(Dimension.xxxSmall1),
      borderRadius: rw(Dimension.xxxSmall1) / Spacing.small1,
      backgroundColor: Color.aquaMarine1,
      marginBottom: rw(Spacing.small2),
    },
    playerProfileAndTextStyle: {
      alignItems: Alignment.center,
      flex: Flex.flex1,
    },
    playerProfileStyle: {
      height: Percentages.hundred,
      width: Percentages.hundred,
    },
    backTitleStyle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
    },
    dragPlayersImageWrapper: {
      height: Dimension.xSmall3,
      width: Dimension.xSmall3,
      borderRadius: Dimension.xSmall3 / CountInt.count2,
      overflow: Overflow.HIDDEN,
      borderColor: theme.colors.background,
      borderWidth: BorderWidth.small1,
    },
    outPlayerInfoStyle: {
      justifyContent: Alignment.center,
    },
    outPlayerContainerStyle: {
      alignItems: Alignment.center,
    },
    addButtonStyle: {
      marginBottom: Spacing.large3,
    },
    outPlayerStyles: {
      borderWidth: BorderWidth.small1,
      borderColor: Color.tomatoRed,
    },
    inPlayerStyle: {
      borderWidth: BorderWidth.small1,
      borderColor: Color.deepGreen,
    },
    flexFull: {
      flex: Flex.flex1,
    },
    rowFlex: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      marginTop: Spacing.medium2,
    },
  });
