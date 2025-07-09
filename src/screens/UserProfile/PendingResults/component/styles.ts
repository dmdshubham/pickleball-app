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
  FontWeight,
  Percentages,
  Position,
  Radius,
  Spacing,
  zIndex,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    cardContainer: {
      paddingHorizontal: Spacing.medium2,
      paddingVertical: Spacing.medium4,
      borderRadius: BorderRadius.medium4,
      backgroundColor: theme.colors.pendingCardBackground,
      width: Percentages.hundred,
      marginBottom: Spacing.large3,
    },
    topRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      marginVertical: Spacing.medium1,
      zIndex: zIndex.zIndex1000,
    },
    topLeftTextStyle: {
      alignSelf: Alignment.flex_start,
    },
    mainScoreAbsoluteStyle: {
      position: Position.absolute,
      flexDirection: FlexDirection.row,
      alignSelf: Alignment.center,
      alignItems: Alignment.center,
      top: -Spacing.xLarge2,
    },
    dashTextStyle: {
      marginHorizontal: Spacing.small1,
      fontWeight: FontWeight.medium,
    },
    addPlayerWrapper: {
      alignItems: Alignment.center,
    },
    playerProfileWrapper: {
      height: Dimension.xSmall3,
      width: Dimension.xSmall3,
    },
    playerProfileStyle: {
      height: Percentages.hundred,
      width: Percentages.hundred,
      borderRadius: Dimension.xSmall3 / Radius.radius2,
      borderWidth: BorderWidth.extraSmall1,
      borderColor: theme.colors.primary,
    },
    playerNameText: {
      textAlign: Alignment.center,
      marginTop: Spacing.small2,
    },
    playerMarginStyle: {
      marginBottom: Spacing.small4,
    },
    singlePlayerMargin: {
      marginBottom: Spacing.xxSmall,
    },
    rowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    firstTeamWrapper: {
      flex: Flex.flexPoint5,
      alignItems: Alignment.center,
    },
    gameScoreWrapper: {
      flex: Flex.flex1,
      alignItems: Alignment.center,
    },
    secondTeamWrapper: {
      flex: Flex.flexPoint5,
      alignItems: Alignment.center,
    },
    multipleScoreBoxStyle: {
      borderColor: theme.dark ? Color.white : Color.textLight,
      borderWidth: BorderWidth.small1,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      borderRadius: BorderRadius.small3,
      marginBottom: Spacing.small4,
      height: Spacing.xxLarge3,
      justifyContent: Alignment.center,
    },
    singleScoreBoxStyle: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      borderRadius: BorderRadius.small3,
      marginBottom: Spacing.small4,
      height: Spacing.xxLarge3,
      justifyContent: Alignment.center,
    },
    btnContainer: {
      marginTop: Spacing.large2,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    alertDescription: {
      marginTop: Spacing.medium1,
      lineHeight: Spacing.large3,
    },
    userStatusIcon: {
      position: Position.absolute,
      right: -CountInt.count2,
      bottom: CountInt.count0,
    },
    statusButtonText: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
      color: theme.colors.text,
      marginLeft: Spacing.medium1,
    },
    statusButtonView: {
      width: Percentages.percent45,
      borderRadius: BorderRadius.large4,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      height: Spacing.xxLarge1,
      borderWidth: BorderWidth.small1,
      borderColor: Color.aquaMarine1,
    },
    statusSelectedButtonView: {
      borderColor: theme.colors.primary,
    },
    marginTopL2: {
      marginTop: Spacing.large2,
    },
    marginTopM4: {
      marginTop: Spacing.medium4,
    },
    marginBottomS4: {
      marginBottom: Spacing.small4,
    },
    marginTopXL4: {
      marginTop: Spacing.xxxLarge4,
    },
    changeResponseText: {
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.interRegular,
      color: theme.colors.text,
      textAlign: Alignment.center,
      marginTop: Spacing.medium3,
    },
  });
