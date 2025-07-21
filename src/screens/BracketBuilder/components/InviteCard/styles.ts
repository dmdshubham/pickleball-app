import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Percentages,
  Spacing,
} from '@constants/common';
import { DarkTheme } from '@react-navigation/native';
import { LightTheme } from '@styles/theme/theme';
import { rh, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createInviteStyles = (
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
    dateTextRowWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: rw(Spacing.medium2),
      marginBottom: rw(Spacing.small4),
    },
    inviterUserImage: {
      height: rw(Dimension.xSmall3),
      width: rw(Dimension.xSmall3),
      borderRadius: rw(Dimension.xSmall3) / Spacing.small1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.textActive,
      marginRight: rw(Spacing.medium2),
    },
    topButtonRowContainer: {
      marginBottom: Spacing.medium1,
    },
    cardBottom: {
      backgroundColor: theme.colors.cardLocationBg,
      paddingHorizontal: Spacing.medium4,
      flexDirection: FlexDirection.row,
      paddingVertical: Spacing.small4,
      borderBottomLeftRadius: Spacing.medium4,
      borderBottomRightRadius: Spacing.medium4,
      alignItems: Alignment.center,
    },
    buttonDecline: {
      backgroundColor: Color.transparent,
      borderWidth: BorderWidth.small1,
      borderColor: Color.iris,
    },
    locationName: {
      marginLeft: Spacing.small3,
      width: Percentages.percent85,
    },
  });
