import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  Dimension,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';

export default StyleSheet.create({
  overlay: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.transparentLightBlack,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  alertText: {
    color: Color.white,
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontLarge2,
    lineHeight: Spacing.xLarge3,
    marginTop: Spacing.large3,
  },
  alertTextDesc: {
    color: Color.white,
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontMedium1,
    marginTop: Spacing.medium1,
    lineHeight: Spacing.large3,
    marginHorizontal: Spacing.large3,
    textAlign: Alignment.center,
  },
});
