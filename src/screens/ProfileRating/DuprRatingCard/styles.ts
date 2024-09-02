import { Alignment, BorderRadius, Color, Dimension, FlexDirection, Fonts, FontSizes, Percentages, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  gradient: {
    height: 250,
    padding: Spacing.medium4,
    borderRadius: BorderRadius.medium4,
  },
  subCard: {
    borderRadius: BorderRadius.medium4,
    paddingVertical: Spacing.medium4,
    paddingHorizontal: Spacing.medium4,
    height: Dimension.xxxxLarge2,
  },
  subCardContent: { 
    backgroundColor: Color.dimBlue, 
    width: Percentages.percent50 
  },
  secondCardContent: {
    width: Percentages.percent40
  },
  typeText: {
    fontFamily: Fonts.sfProMedium,
    fontSize: FontSizes.fontMedium3,
  },
  ratingText: {
    fontFamily: Fonts.workSansExtraBold,
    fontSize: FontSizes.fontLarge3,
  },
  idText: {
    fontFamily: Fonts.workSansExtraBold,
    fontSize: FontSizes.fontLarge1,
  },
  duprSuccessText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontLarge6,
  },
  continueNote: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
    marginTop: Spacing.small4,
  },
  innerCard: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    top: Spacing.xxxLarge4,
  }
});
