import { Flex, Fonts, FontSizes, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  leaderBoardContainer: {
    flex: Flex.flex1,
  },
  leaderBoardView: {
    paddingBottom: Spacing.spacing200,
  },
  leaderBoardItem: {
    flex: Flex.flex1,
    marginVertical: Spacing.medium4,
    paddingHorizontal: Spacing.medium4,
  },
  emptyView: { marginTop: Spacing.large3, marginHorizontal: Spacing.medium4 },
  whatWouldYouTextStyle: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
  },
  completeAndPlayOffBtn: {
    marginBottom: Spacing.xxSmall,
  },
  columnDesTextInfo: {
    marginTop: Spacing.medium4,
  },
  buttonMargins:{
    marginTop: Spacing.medium4
  }
});
