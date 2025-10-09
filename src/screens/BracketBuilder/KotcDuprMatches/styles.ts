import { StyleSheet } from 'react-native';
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
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { rh, rw } from '@utils/commonUtils';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createKotcMatchesStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    safeArea: {
      paddingTop: Spacing.xxSmall,
    },
    remainMatch: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      color: theme.colors.text,
      lineHeight: Spacing.large3,
    },
    startOverText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontSmall4,
      color: theme.colors.text,
      lineHeight: Spacing.large2,
    },
    removePlayerButton: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.primary,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium3,
      borderRadius: Spacing.large3,
      paddingVertical: Spacing.small2,
      alignSelf: Alignment.flex_end,
      marginTop: Spacing.large2,
      marginLeft: Spacing.small4,
    },
    container: {
      flex: Spacing.xSmall1,
      paddingTop: Spacing.large3,
    },
    startMatchContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
    },
    startOverContainer: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.primary,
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
      marginRight: Spacing.large2,
      paddingBottom: Spacing.medium2,
    },
    roundsRow: {
      flexDirection: FlexDirection.row,
      marginTop: Spacing.large3,
    },
    roundText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium3,
    },
    roundInactive: {
      color: Color.aquaMarine1,
    },
    roundActive: {
      color: theme.colors.primary,
    },
    bottomBorder: {
      borderBottomWidth: BorderWidth.extraSmall3,
      borderBottomColor: theme.colors.primary,
      paddingHorizontal: Spacing.small4,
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
      bottom: Spacing.large2,
      alignSelf: Alignment.center,
    },
    whatWouldYouTextStyle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Spacing.large3,
    },
    matchesListContentContainer: {
      paddingBottom: rh(Spacing.xxLarge3),
      paddingTop: Spacing.large3,
    },
    indicatorBackground: {
      backgroundColor: theme.colors.background,
    },
    parentContainer: {
      flex: Flex.flex1,
      backgroundColor: theme.colors.background,
    },
    benchPlayerViewStyle: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingVertical: Spacing.small4,
      backgroundColor: theme.colors.courtCardBG,
      borderRadius: BorderRadius.small3,
      borderColor: theme.colors.borderLine,
      borderWidth: BorderWidth.small1,
      paddingLeft: Spacing.small3,
      paddingRight: Spacing.medium4,
      marginBottom: Spacing.medium2,
    },
    benchTextStyle: {
      marginBottom: Spacing.medium2,
    },
    benchPlayerCountText: {
      marginRight: Spacing.medium4,
      marginLeft: Spacing.small4,
    },
    benchPlayerProfile: {
      height: rw(Dimension.xSmall2),
      width: rw(Dimension.xSmall2),
      borderRadius: rw(Dimension.xSmall2) / BorderRadius.small1,
      marginRight: Spacing.small4,
      borderWidth: BorderWidth.small1,
      borderColor: Color.white,
    },
    roundHeaderContainer: {
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: theme.colors.deviderLine,
    },
    userNameStyle: {
      width: Percentages.percent50,
    },
    optOutButton: {
      position: Position.absolute,
      right: Spacing.medium4,
      height: Percentages.hundred,
      justifyContent: Alignment.center,
      padding: Spacing.small1,
    },
    indicatorStyle: {
      position: Position.absolute,
      height: Percentages.hundred,
      width: Percentages.hundred,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      zIndex: CountInt.count1,
    },
    groupCreatedMatchesText: {
      padding: Spacing.medium4,
      borderRadius: BorderRadius.medium4,
      backgroundColor: theme.colors.cardBackground,
      marginTop: Spacing.medium4,
    },
    startMatchesButton: {
      marginTop: Spacing.large3,
    },
    outPlayerStyles: {
      borderWidth: BorderWidth.small1,
      borderColor: Color.tomatoRed,
    },
    inPlayerStyle: {
      borderWidth: BorderWidth.small1,
      borderColor: Color.deepGreen,
    },
    removePlayerRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      marginBottom: Spacing.medium4,
    },
    removePlayerTextStyle: {
      marginBottom: Spacing.large3,
      fontSize: FontSizes.fontMedium5,
      fontFamily: Fonts.workSansSemiBold,
    },
    playerNameTextStyle: {
      width: Percentages.percent80,
    },
    buttonRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.flex_end,
    },
    playerNameRowStyles: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    doublePlayerBenchContainer: {
      width: Percentages.percent65,
    },
  });
