import { PixelRatio, StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Percentages,
  Spacing,
  Thickness,
  Width,
  windowWidth,
} from '@constants/common';
import { isiOS } from '@constants/platform';

export const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    paddingHorizontal: Spacing.large3,
    paddingBottom: Spacing.xxxxLarge3,
  },
  locView: {
    backgroundColor: Color.greyDark,
    padding: Spacing.medium2,
    borderRadius: BorderRadius.medium4,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center
  },
  locText: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
    flex: Spacing.xSmall1,
    marginHorizontal: Spacing.medium1,
  },
  locationName: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
    marginTop: Spacing.large3,
    marginBottom: Spacing.small4
  },
  imageView: {
    alignItems: Alignment.flex_start,
  },
  courtAmenitiesView: {
    marginTop: Spacing.xxSmall,
  },
  scrollStyle: {
    flex: Spacing.xSmall1,
    marginTop: Spacing.large2,
  },
  tabContainer: {
    marginBottom: Spacing.large3,
    marginTop: Spacing.large3,
  },
  courtName: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
  },
  courtNameInput: {
    borderBottomColor: Color.dimGray,
    borderBottomWidth: BorderWidth.small1,
    paddingVertical: Spacing.medium1,
    fontSize: FontSizes.fontLarge2,
    marginBottom: Spacing.large3,
  },
  rowInputWrapper: {
    flexDirection: FlexDirection.row,
    marginTop: Spacing.small4,
  },
  countryCodeWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingVertical: Spacing.small4,
    borderWidth: BorderWidth.small1,
    borderColor: Color.shadowGray,
    paddingHorizontal: Spacing.large2,
    borderRadius: BorderRadius.medium2,
    height: Spacing.xxxLarge3,
  },
  inputWrapper: {
    flex: Spacing.xSmall1,
    marginLeft: Spacing.small4,
  },
  innerInputStyle: {
    borderWidth: BorderWidth.small1,
    borderColor: Color.shadowGray,
    paddingHorizontal: Spacing.medium2,
    borderRadius: BorderRadius.medium2,
    height: Spacing.xxxLarge3,
  },
  inputStyle: {
    borderBottomWidth: BorderWidth.extraSmall,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.interRegular,
  },
  inputContainerStyle: {
    marginTop: Spacing.large1,
  },
  inputContainerStyle24: {
    marginTop: Spacing.large3,

  },
  parentStyle:{
    marginBottom:Width.width0
  },
  divider:{
    width: Percentages.hundred,
    height: Height.height1,
    marginVertical: Spacing.medium4,
    backgroundColor: Color.tabUnselected,
  },
  dropDownStyle: {
    height: Spacing.xxxLarge4,
    borderBottomColor: Color.dimGray,
    borderBottomWidth: BorderWidth.small1,
    borderWidth: BorderWidth.small1,
    borderColor: Color.shadowGray,
    paddingHorizontal: Spacing.large2,
    borderRadius: BorderRadius.medium2,
  },
  placeholderStyle: {
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.interRegular,
  },
  label: {
    marginBottom: Spacing.small3,
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
  },
  countrySearchStyle:{
    fontSize: PixelRatio.roundToNearestPixel(isiOS ? FontSizes.fontMedium1:FontSizes.fontSize10),
    includeFontPadding: false, 
    borderRadius: BorderRadius.medium1,
    color: Color.white,
  },
  toggleContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    marginTop: Spacing.medium2,
  },
  normalText: {
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontWeight:FontWeight.medium,
    lineHeight: Spacing.large3,
    fontFamily: Fonts.workSansMedium,
    width: windowWidth * 0.6,
  },
  
});
