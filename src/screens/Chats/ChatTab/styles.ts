import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Spacing,
  Thickness,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const topTabStyles = StyleSheet.create({
  tabWrapper: {
    paddingHorizontal: Dimension.xSmall1,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingBottom: Dimension.xSmall1,
    borderBottomColor: Color.lightGrey,
    borderBottomWidth: Dimension.xxxxSmall2,
    marginTop: Spacing.small4,
  },
  topTabBottomBar: {
    borderBottomColor: Color.aquaMarine1,
    borderBottomWidth: Thickness.medium1,
  },
  topTabButton: {
    paddingBottom: Spacing.small4,
  },
});
