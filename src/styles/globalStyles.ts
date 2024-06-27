import { StyleSheet } from 'react-native';
import { Color, FontSizes, FontWeight, Fonts, Spacing } from '../constants/common';

const globalStyles = StyleSheet.create({
  headings: {
    color: Color.white,
    fontSize: FontSizes.fontLarge6,
    fontWeight: FontWeight.medium,
    lineHeight: Spacing.xxLarge3,
    fontFamily: Fonts.workSans
  },
  subHeadings: {
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontWeight: FontWeight.normal,
    lineHeight: Spacing.large3,
    fontFamily: Fonts.sfPro
  },
});

export default globalStyles;
