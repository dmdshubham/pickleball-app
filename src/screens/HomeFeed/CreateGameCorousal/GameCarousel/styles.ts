import { Alignment, BorderRadius, Color, Dimension, Fonts, FontSizes, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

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
    flex:Dimension.xxxxSmall2,
    borderRadius: BorderRadius.medium2,
  },
});
