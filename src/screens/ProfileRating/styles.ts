import { StyleSheet } from 'react-native';
import { Alignment, Color, Dimension, FlexDirection, Fonts, FontSizes, Percentages, Spacing } from '../../constants/common';

export const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    backgroundColor: Color.black,
  },
  rateYourSelfHeader: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium5,
    color: Color.white,
    lineHeight: Spacing.large3,
  },
  rateYourSelfContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center
  },
  marginVertical12: {
    marginVertical: Spacing.medium2,
    width: Percentages.percent70
  },
  ratingsView: {
    flexBasis: Percentages.percent20,
    fontSize: FontSizes.fontLarge2,
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    lineHeight: Spacing.xLarge3,
    borderBottomWidth: Spacing.xSmall1,
    borderColor: Color.dimGray,
    textAlign: Alignment.center ,
    paddingBottom: Spacing.small2,
  },
  marginBottom8: {
    marginBottom: Spacing.small4
  },
  marginBottom12: {
    marginBottom: Spacing.medium2
  },
  marginTop32: {
    marginTop: Spacing.xLarge3,
  },
  marginTop6: {
    marginTop: Spacing.small3
  },
  flexStyle: {
    flexDirection: FlexDirection.row
  },
  scrollViewContent: {
    flex: Spacing.xSmall1,
    padding: Spacing.large3,
  },
  scrollViewInnerContent: {
    bottom: Spacing.xxLarge3,
  },
  bottomSpace: {
    bottom: Spacing.xxSmall, 
    width: Percentages.hundred, 
    backgroundColor: Color.black,
  },
  duprView: {
    padding: Spacing.medium4,
    backgroundColor: Color.greyDark,
    borderRadius: Spacing.medium4,
    flexDirection: FlexDirection.row,
    marginBottom: Spacing.xLarge3
  },
  duprSubView: {
    marginLeft: Spacing.large4,
    flex: 1
  },
  noRatingTxt: {
    color: Color.aquaMarine1,
    marginBottom: Spacing.small4
  },
  padding24: {
    paddingHorizontal: Spacing.large3
  }
});
