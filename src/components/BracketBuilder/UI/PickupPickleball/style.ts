import {
  Alignment,
  BorderRadius,
  Color,
  Flex,
  FlexDirection,
  FontWeight,
  Spacing
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Color.chineseBlack,
    borderRadius: BorderRadius.medium4,
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.medium4,
    flexDirection:FlexDirection.row,
  },
  title:{
    fontWeight:FontWeight.medium,
    marginBottom:Spacing.small4,
    letterSpacing:Spacing.xSmall1
  },
  description:{
    lineHeight:Spacing.medium4,
    fontWeight:FontWeight.normal,
  },
  iconContainer:{
    alignSelf: Alignment.center,
  },
  viewContainer:{
    flex: Flex.flex1,
    paddingHorizontal: Spacing.small4,
  },
});