import { StyleSheet } from 'react-native';
import { Alignment, Color, FlexDirection, Spacing } from '@constants/common';
import { rh } from '@utils/commonUtils';

export const inviteSuccessStyles = StyleSheet.create({
  modalView: {
    backgroundColor: Color.chineseBlack,
    padding: Spacing.large3,
    borderRadius: Spacing.medium4,
    marginBottom: rh(Spacing.medium4),
  },
  inviteName: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  name: {
    marginTop: Spacing.xxSmall,
    marginLeft: Spacing.small4,
  },
  listContainer: {
    marginTop: Spacing.medium4,
    marginBottom: Spacing.xxxLarge3,
  },
  container: {
    flex: Spacing.xSmall1,
    justifyContent: Alignment.flex_end,
    paddingHorizontal: rh(Spacing.medium3),
  },
  continueButton: {
    marginBottom: rh(Spacing.large2),
  },
});
