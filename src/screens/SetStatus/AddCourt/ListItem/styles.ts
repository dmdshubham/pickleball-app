import { StyleSheet } from 'react-native';
import {
  Spacing,
  FlexDirection,
  Alignment,
  Dimension,
  Color,
  BorderRadius,
  BorderWidth,
  Percentages,
  Width,
  Height,
} from '@constants/common';

export const styles = StyleSheet.create({
  listItemView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.medium2,
  },
  checkButton: {
    height: Dimension.xxSmall3,
    width: Dimension.xxSmall3,
    borderColor: Color.lightGrey,
    borderRadius: BorderRadius.medium1,
    borderWidth: BorderWidth.small1,
  },
  listFirstItemView: {
    flexDirection: FlexDirection.row,
    flex: Spacing.xSmall1,
  },
  locationTextWrapper: {
    width: Percentages.percent80,
    marginLeft: Spacing.medium4,
  },
  radioButtonOuter: {
    width: Width.width24,
    height: Height.height24,
    borderRadius: 12,
    borderWidth: BorderWidth.borderWidth2,
    borderColor: '#666',
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  radioButtonInner: {
    width: Width.width10,
    height: Height.height10,
    borderRadius: BorderRadius.small3,
    backgroundColor: Color.arcticLime,
  },
  radioButton: {
    width: Width.width24,
    height: Height.height24,
    borderRadius: BorderRadius.extraLarge,
    borderWidth: BorderWidth.small1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
});
