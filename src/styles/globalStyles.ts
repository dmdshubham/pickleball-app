import { StyleSheet } from 'react-native';
import { Color, FontSizes, FontWeight, Spacing } from '../constants/common';

const globalStyles = StyleSheet.create({
  headings: {
    color: Color.white,
    fontSize: FontSizes.fontLarge6,
    fontWeight: FontWeight.medium,
    lineHeight: Spacing.xxLarge3
  },
  subHeadings: {
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontWeight: FontWeight.normal,
    lineHeight: Spacing.large3
  },
});

export default globalStyles;
