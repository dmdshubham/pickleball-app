import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  Dimension,
  FlexDirection,
  BorderRadius,
  Alignment,
} from '@constants/common';

export const styles = StyleSheet.create({
  locTxt: {
    marginTop: Dimension.xxSmall3,
    marginBottom: Spacing.small3,
  },
  locContainer: {
    flexDirection: FlexDirection.row,
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    paddingVertical: Spacing.medium2,
    paddingHorizontal: Spacing.large1,
    justifyContent: Alignment.space_between,
    marginTop: Spacing.large1,
    alignItems: Alignment.center,
  },
  edit: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: Color.arcticLime,
    width: Dimension.xSmall3,
    height: Dimension.xSmall3,
    borderRadius: Dimension.medium1 / 2,
  },
  courtTxt: {
    flex: Spacing.xSmall1,
    marginHorizontal: Spacing.medium2,
  },
});
