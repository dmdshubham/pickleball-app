import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Flex,
  FlexDirection,
  FontWeight,
  Percentages,
  Spacing,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  cardBorder: {
    borderWidth: BorderWidth.small1,
    borderColor: Color.raisinCharcoal,
    overflow: Overflow.HIDDEN,
    padding: BorderWidth.extraSmall03,
  },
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
    lineHeight: Spacing.large2,
    width: Percentages.percent90,
  },
  iconContainer: {
    alignSelf: Alignment.center,
  },
  viewContainer: {
    flex: Flex.flex1,
    paddingHorizontal: Spacing.small4,
  },
});
