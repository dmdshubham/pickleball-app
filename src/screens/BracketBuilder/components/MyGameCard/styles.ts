import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  FlexDirection,
  Height,
  Percentages,
  Spacing,
  Width,
  zIndex,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rh, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createGameCardStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    gameCardContainer: {
      backgroundColor: theme.colors.courtCardBG,
      marginBottom: rh(Spacing.small4),
      borderRadius: BorderRadius.medium4,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.cardLocationBg,
    },
    inviteGameCard: {
      backgroundColor: theme.colors.courtCardBG,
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
      backgroundColor: Color.greyDark,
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
    cardBottom: {
      backgroundColor: theme.colors.cardLocationBg,
      paddingHorizontal: Spacing.medium4,
      flexDirection: FlexDirection.row,
      paddingVertical: Spacing.small4,
      borderBottomLeftRadius: BorderRadius.medium3,
      borderBottomRightRadius: BorderRadius.medium3,
      alignItems: Alignment.center,
    },
    inviterUserWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    leftAuto: {
      marginLeft: Alignment.auto,
    },
    marginLeftMedium2: {
      marginLeft: Spacing.medium2,
    },
    locationName: {
      marginLeft: Spacing.small3,
      width: Percentages.percent85,
    },
  });
