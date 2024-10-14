import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Opacity,
  Spacing,
  Thickness,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    height: Dimension.xLarge1,
    flexDirection: FlexDirection.row,
    backgroundColor: Color.greyDark,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium2,
  },
  headerTxt: {
    color: Color.arcticLime,
  },
  flex1: {
    flex: Spacing.xSmall1,
  },
  disabledRight: {
    opacity: Opacity.opacity5,
  },
  leftImage: {
    borderWidth: Thickness.small2,
    borderColor: Color.white,
    height: Spacing.xLarge4,
    width: Spacing.xLarge4,
    borderRadius: Spacing.xLarge4 / Spacing.small1,
    marginRight: Spacing.small4,
  },
});
