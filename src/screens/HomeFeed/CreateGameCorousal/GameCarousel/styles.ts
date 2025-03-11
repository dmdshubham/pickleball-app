import { Alignment, Color, Fonts, FontSizes, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';
import { CARD_HEIGHT, CARD_WIDTH } from '.';

export const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.large2,
  },
  title: {
    fontSize: FontSizes.fontMedium5,
    fontFamily: Fonts.workSansMedium,
    marginBottom: Spacing.large3,
    color: Color.arcticLime,
    marginLeft: Spacing.large3,
  },
  cardContainer: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
  },
});
