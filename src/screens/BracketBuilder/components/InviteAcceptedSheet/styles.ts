import { Alignment, BorderRadius, Color, FlexDirection, Spacing } from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createInviteAcceptSheetStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    updateSheetContainer: {
      paddingHorizontal: Spacing.xxSmall,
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
    updateSheetHeader: {
      paddingLeft: Spacing.large3,
      paddingRight: Spacing.medium2,
      paddingVertical: Spacing.medium2,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.deviderLine,
      marginBottom: Spacing.large3,
      borderTopLeftRadius: BorderRadius.large3,
      borderTopRightRadius: BorderRadius.large3,
    },
    sheetContentWrapper: {
      paddingHorizontal: Spacing.large3,
      paddingBottom: Spacing.large3,
    },
    nextGameTextContainer: {
      marginTop: Spacing.large3,
    },
    selectYourStatusText: {
      marginTop: Spacing.large3,
    },
  });
