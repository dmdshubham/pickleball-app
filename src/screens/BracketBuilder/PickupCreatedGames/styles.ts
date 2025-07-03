import {
  Alignment,
  Color,
  Flex,
  FontWeight,
  Position,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    paddingTop: Spacing.xxSmall,
  },
  buttonContainer: {
    marginTop: Spacing.large3,
    marginBottom: Spacing.medium4,
  },
  buttonTitleStyle: {
    paddingRight: Spacing.medium1,
    fontWeight: FontWeight.medium,
  },
  playerList: {
    gap: Spacing.medium4,
    marginTop: Spacing.large3,
  },
  bottomBtnContainer: {
    position: Position.relative,
    alignSelf: Alignment.center,
    backgroundColor: Color.transparent,
    paddingTop: Spacing.xxSmall,
  },
  topHeaderContainer: {
    backgroundColor: Color.chineseBlack,
    paddingHorizontal: Spacing.medium4,
  },
  headerStyle: {
    backgroundColor: Color.chineseBlack,
    marginBottom: Spacing.large3,
    paddingHorizontal: Spacing.medium4,
  },
  parentContainer: {
    backgroundColor: Color.jetBlack,
    flex: Flex.flex1,
  },
  myGameContainer: {
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.medium4,
  },
  leaderBoardContainer: {
    paddingHorizontal: Spacing.xxSmall,
  },
  headerContainerStyle: {
    paddingHorizontal: Spacing.medium4,
  },
});
