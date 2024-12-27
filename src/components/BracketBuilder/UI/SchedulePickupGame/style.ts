import {
  Alignment,
  BorderRadius,
  Color,
  FlexDirection,
  FontWeight,
  Percentages,
  Spacing
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Color.arcticLime,
    borderRadius: BorderRadius.medium4,
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.small4,
    flexDirection:FlexDirection.row,
    alignItems: Alignment.center,
  },
  title:{
    fontWeight:FontWeight.medium,
    marginBottom:Spacing.small2,
    letterSpacing:Spacing.xSmall1
  },
  description:{
    lineHeight:Spacing.medium4

  },
  iconContainer:{
    width:Percentages.percent18,
    alignItems: Alignment.flex_end,
  },
  viewContainer:{
    width:Percentages.percent82,
  },
});
