import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Spacing,
} from '@constants/common';

export const styles = StyleSheet.create({
  noNeedToResetTxt: { alignSelf: Alignment.center },
  dividerView: {
    justifyContent: Alignment.space_between,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginBottom: Spacing.large3,
  },
  divider: {
    height: Height.height1,
    width: Percentages.percent40,
    backgroundColor: Color.tabUnselected,
  },
  footer: {
    marginTop: Spacing.large3,
    alignSelf: Alignment.center,
    color: Color.arcticLime,
  },
  or: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
    color: Color.white,
  },
});
