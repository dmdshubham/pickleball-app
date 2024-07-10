import { StyleSheet } from 'react-native';
import { Alignment, Color, FontSizes, FontWeight, Fonts, Spacing } from '../constants/common';
import { isAndroid } from '../constants/platform';

const globalStyles = StyleSheet.create({
  primaryText: {
    color: Color.white,
    fontSize: FontSizes.fontLarge6,
    fontWeight: FontWeight.medium,
    lineHeight: Spacing.xxLarge3,
    fontFamily: Fonts.workSans
  },
  secondaryText: {
    fontFamily: Fonts.sfPro,
    fontSize: FontSizes.fontSmall2,
    fontWeight: FontWeight.normal,
    color: Color.white,
    lineHeight: Spacing.medium4,
  },
  subHeading: {
    fontFamily: Fonts.sfPro,
    fontSize: FontSizes.fontMedium1,
    fontWeight: FontWeight.normal,
    color: Color.white,
    lineHeight: Spacing.large3,
  },
  footer: {
    marginTop: Spacing.large3,
    alignItems: Alignment.center
  },
  imgBgContainer: {
    flexGrow: Spacing.xSmall1,
    padding: Spacing.large3,
    justifyContent: Alignment.flex_end,
  },
  margin50: {
    marginTop: isAndroid ? Spacing.large2 : Spacing.xxSmall,
    marginBottom: Spacing.large3
  },
  marginRight12: {
    marginRight: Spacing.medium2
  }
});

export default globalStyles;
