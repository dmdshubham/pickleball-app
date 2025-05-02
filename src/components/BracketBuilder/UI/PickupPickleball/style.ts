import {
  Alignment,
  BorderRadius,
  Color,
  Flex,
  FlexDirection,
  FontWeight,
  Percentages,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Color.chineseBlack,
    borderRadius: BorderRadius.medium4,
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.medium4,
    flexDirection: FlexDirection.row,
  },
  title: {
    marginBottom: Spacing.small4,
  },
  description: {
    width: Percentages.percent80,
  },
  iconContainer: {
    alignSelf: Alignment.center,
  },
  viewContainer: {
    flex: Flex.flex1,
    paddingHorizontal: Spacing.small4,
  },
});