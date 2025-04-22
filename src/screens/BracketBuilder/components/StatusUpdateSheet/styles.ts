import { Alignment, Color, FlexDirection, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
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
  statusUpdateOption: {
    marginTop: Spacing.large3,
  },
  selectYourStatusText: {
    marginTop: Spacing.large3,
  },
});
