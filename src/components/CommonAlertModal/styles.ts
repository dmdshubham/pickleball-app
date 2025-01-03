import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
} from '@constants/common';

export const styles = StyleSheet.create({
  alertText: {
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontLarge4,
    lineHeight: Spacing.xLarge3,
  },
  overlay: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.transparentLightBlack,
    justifyContent: Alignment.center,
  },
  bottomSheet: {
    backgroundColor: Color.chineseBlack,
    borderRadius: BorderRadius.large2,
    padding: Spacing.large3,
    width: Percentages.percent85,
    alignSelf: Alignment.center,
  },
  btnLogin: {
    marginTop: Spacing.medium4,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  spacing16: {
    marginRight: Spacing.medium4,
  },
});
