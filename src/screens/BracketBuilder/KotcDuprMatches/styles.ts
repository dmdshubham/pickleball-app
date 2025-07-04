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
import { rh } from '@utils/commonUtils';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createKotcMatchesStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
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
      justifyContent: Alignment.space_between,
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
      marginRight: Spacing.large2,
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
      bottom: Spacing.small2,
      alignSelf: Alignment.center,
    },
    whatWouldYouTextStyle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Spacing.large3,
    },
    matchesListContentContainer: {
      paddingBottom: rh(Spacing.large4),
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
      backgroundColor: Color.greyDark,
      borderRadius: BorderRadius.small3,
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
      height: Dimension.xSmall2,
      width: Dimension.xSmall2,
      borderRadius: Dimension.xSmall2 / BorderRadius.small1,
      marginRight: Spacing.small4,
      borderWidth: BorderWidth.small1,
      borderColor: Color.white,
    },
    roundHeaderContainer: {
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: Color.aquaMarine1,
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
      backgroundColor: Color.greyDark,
      marginTop: Spacing.medium4,
    },
    startMatchesButton: {
      marginTop: Spacing.large3,
    },
  });
