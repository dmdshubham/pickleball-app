import { Flex, Spacing } from '@constants/common';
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
    paddingHorizontal: Spacing.small4,
    marginVertical: Spacing.medium4,
  },
  emptyView: { marginTop: Spacing.large3, marginHorizontal: Spacing.medium4 },
});
