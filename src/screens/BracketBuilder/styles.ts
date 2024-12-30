import { Alignment, Color, FontWeight, Height, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const bracketBuilderStyles = StyleSheet.create({
  safeArea: {
    backgroundColor: Color.chineseBlack,
  },
  wrapper: {
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.large3,
  },
  featureText: {
    paddingVertical:Spacing.large3,
    fontWeight: FontWeight.medium,
    lineHeight:Height.height40
  },
  descriptionText: {
    padding: Spacing.large3,
    backgroundColor: Color.greyDark,
  },
  saperatorHeight:{height: Height.height14},

  bottomsheetView: {
    justifyContent: Alignment.flex_end,
    alignItems: Alignment.center,
  },
});
