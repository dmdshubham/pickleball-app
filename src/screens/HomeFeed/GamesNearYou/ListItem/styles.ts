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
    marginTop: -4
  }, 
  closeImgStyle: {
    width: Dimension.medium1,
    alignItems: Alignment.flex_end,
    alignSelf: Alignment.center
  },
  listItemView: {
    backgroundColor: Color.greyDark,
    flexDirection: FlexDirection.row,
    paddingHorizontal: Spacing.medium4,
  },
  locationCard: {
    borderRadius: Spacing.medium4,
    paddingVertical: Spacing.medium1,

  },
  locationCardAsHeader:{
    borderTopLeftRadius: Spacing.large3,
    borderTopRightRadius: Spacing.large3,
    paddingVertical: Spacing.large3,
  },
  flexDirRow: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center
  },
  dotSeperator: {
    backgroundColor: Color.arcticLime,
    height: Dimension.xxxSmall1, 
    width: Dimension.xxxSmall1,
    borderRadius: Dimension.xxxSmall1, 
    marginHorizontal: Spacing.small3
  },
});
