import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
} from '../../constants/common';
import { Overflow } from '@enums/ENUM';

export const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    backgroundColor: Color.chineseBlack,
  },
  rateYourSelfHeader: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium5,
    color: Color.white,
    lineHeight: Spacing.large3,
  },
  marginVertical12: {
    marginVertical: Spacing.medium2,
    width: Percentages.percent70,
  },
  ratingsView: {
    flexBasis: Percentages.percent20,
    fontSize: FontSizes.fontLarge2,
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    lineHeight: Spacing.xLarge3,
    borderBottomWidth: Spacing.xSmall1,
    borderColor: Color.dimGray,
    textAlign: Alignment.center,
    paddingBottom: Spacing.small2,
  },
  marginBottom8: {
    marginBottom: Spacing.small4,
  },
  marginBottom12: {
    marginBottom: Spacing.medium2,
  },
  marginTop6: {
    marginTop: Spacing.small3,
    width: Percentages.percent95,
  },
  flexStyle: {
    flexDirection: FlexDirection.row,
  },
  scrollViewContent: {
    flex: Spacing.xSmall1,
    padding: Spacing.large3,
  },
  scrollViewInnerContent: {
    bottom: Spacing.xxLarge3,
    marginTop: Spacing.large3,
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
    marginBottom: Spacing.xLarge3,
    marginTop: Spacing.large3,
  },
  duprSubView: {
    marginLeft: Spacing.large4,
    flex: 1,
  },
  noRatingTxt: {
    color: Color.aquaMarine1,
    marginBottom: Spacing.small4,
  },
  padding24: {
    paddingHorizontal: Spacing.large3,
  },
  duprWebviewContainer: {
    flex: Dimension.xxxxSmall2,
    margin: Spacing.large1,
    borderRadius: BorderRadius.medium4,
    overflow: Overflow.HIDDEN,
  },
  headerTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
  },
  headerContainer: {
    backgroundColor: Color.chineseBlack,
  },
});
