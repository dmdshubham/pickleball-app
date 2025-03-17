import { BorderRadius, Color, Elevation, Fonts, FontSizes, Opacity, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';
import { CARD_HEIGHT, CARD_WIDTH } from '../GameCarousel';

export const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    backgroundColor: Color.chineseBlack,
    borderRadius: BorderRadius.medium2,
    padding: Spacing.medium4,
    shadowColor: Color.black,
    shadowOpacity: Opacity.opacity1,
    shadowRadius: BorderRadius.small2,
    elevation: Elevation.elevation5,
  },
  name: {
    fontSize: FontSizes.fontLarge2,
    fontFamily: Fonts.workSansMedium,
    marginBottom: Spacing.medium4,
    color: Color.softViolet,
    marginTop: Spacing.small4,
  },
  description: {
    fontSize: FontSizes.fontSmall2,
    color: Color.white,
    fontFamily: Fonts.workSansRegular,
  },
});
