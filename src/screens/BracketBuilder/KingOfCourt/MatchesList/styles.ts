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
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createScrambleMatchStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    safeArea: {
      flex: Flex.flex1,
      backgroundColor: theme.colors.background,
    },
    remainMatch: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      color: theme.colors.text,
      lineHeight: Spacing.large3,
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
      marginBottom: Spacing.medium4,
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
      marginRight: Spacing.small3,
      paddingHorizontal: Spacing.small4,
      paddingBottom: Spacing.medium2,
    },
    roundsRow: {
      flexDirection: FlexDirection.row,
    },
    roundText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium3,
    },
    roundInactive: {
      color: Color.aquaMarine1,
    },
    roundActive: {
      color: theme.colors.activeBorderColor,
    },
    bottomBorder: {
      borderBottomWidth: BorderWidth.extraSmall3,
      borderBottomColor: theme.colors.activeBorderColor,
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
      bottom: rh(Spacing.medium1),
      alignSelf: Alignment.center,
    },
    whatWouldYouTextStyle: {
      fontFamily: Fonts.workSansRegular,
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
      backgroundColor: theme.colors.background,
    },
    parentContainer: {
      flex: Flex.flex1,
    },
    poolHeaderStyles: {
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: theme.colors.borderLine,
    },
    startMatchesButton: {
      marginTop: Spacing.large3,
    },
    groupCreatedMatchesText: {
      padding: Spacing.medium4,
      borderRadius: BorderRadius.medium4,
      backgroundColor: theme.colors.cardBackground,
      marginTop: Spacing.medium4,
    },
    outPlayerStyles: {
      borderWidth: BorderWidth.small1,
      borderColor: Color.tomatoRed,
    },
    inPlayerStyle: {
      borderWidth: BorderWidth.small1,
      borderColor: Color.deepGreen,
    },
    startOverTextStyle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontSmall4,
      color: theme.colors.text,
      lineHeight: Spacing.large2,
    },
  });
