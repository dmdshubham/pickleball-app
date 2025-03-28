import { Alignment, Color, FlexDirection, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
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
  nextGameDayText: {
    marginTop: Spacing.large3,
  },
  rowContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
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
});
