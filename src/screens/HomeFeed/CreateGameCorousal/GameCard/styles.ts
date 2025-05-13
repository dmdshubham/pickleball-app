import { BorderRadius, Color, Elevation, Fonts, FontSizes, Height, Opacity, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';
import { CARD_HEIGHT, CARD_WIDTH } from '../GameCarousel';

export const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    minHeight: CARD_HEIGHT,
    maxHeight: Height.height250,
    backgroundColor: Color.chineseBlack,
    borderRadius: BorderRadius.medium2,
    padding: Spacing.medium4,
    shadowColor: Color.black,
    shadowOpacity: Opacity.opacity1,
    shadowRadius: BorderRadius.small2,
    elevation: Elevation.elevation5,
  },
  name: {
    fontSize: FontSizes.fontMedium5,
    fontFamily: Fonts.workSansSemiBold,
    marginVertical: Spacing.small3,
    color: Color.softViolet,
  },
  description: {
    fontSize: FontSizes.fontSmall4,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
    lineHeight: 20,
  },
});
