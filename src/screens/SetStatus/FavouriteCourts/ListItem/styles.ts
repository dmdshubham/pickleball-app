import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  FlexDirection,
  Alignment,
  Dimension,
} from '@constants/common';

export const styles = StyleSheet.create({
  headingTitleView: {
    marginLeft: Spacing.medium4,
    flex: Spacing.xSmall1,
  },
  closeImgStyle: {
    width: Dimension.medium1,
    alignItems: Alignment.flex_end,
  },
  countStyle: {
    marginTop: Spacing.small3,
  },
  listItemView: {
    // backgroundColor: Color.greyDark,
    borderRadius: Spacing.medium4,
    flexDirection: FlexDirection.row,
    // padding: Spacing.large3,
  },
  listMainStyle: {
    marginHorizontal: Spacing.medium4,
    marginTop: Spacing.large3,
  },
});
