import { StyleSheet } from 'react-native';
import { Alignment, Color, FlexDirection, FontSizes, FontWeight, Fonts, Percentages, Spacing } from '../constants/common';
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
  header2: {
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontWeight: FontWeight.medium,
    lineHeight: Spacing.large3,
    fontFamily: Fonts.workSans
  },
  normalText: {
    color: Color.white,
    fontSize: FontSizes.fontSmall2,
    fontWeight: FontWeight.normal,
    lineHeight: Spacing.medium3,
    fontFamily: Fonts.sfPro
  },
  smallText: {
    color: Color.white,
    fontSize: FontSizes.fontSmall0,
    fontWeight: FontWeight.normal,
    lineHeight: Spacing.medium4,
    fontFamily: Fonts.sfPro
  },
  footer: {
    marginTop: Spacing.large3,
    alignItems: Alignment.center,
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
  },
  marginBottom16: {
    marginBottom: Spacing.medium4
  },
  marginBottom11: {
    marginBottom: 11.5
  },
  marfinLeft8: {
    marginLeft: Spacing.small4
  },
  centeredView: {
    flex: 1,
    justifyContent: Alignment.flex_end,
    alignItems: Alignment.center,
    opacity: 0.85,
    backgroundColor: Color.dimGray,
  },
  modalView: {
    width: Percentages.hundred,
    backgroundColor: Color.black,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    padding: Spacing.large3,
    shadowColor: Color.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    paddingBottom: 80
  },
  extraStyle: {
    marginBottom: Spacing.medium4,
    width: Percentages.percent80
  },
  points: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center
  },
  topTabText: {
    color: Color.white,
    fontSize: FontSizes.fontLarge2,
    fontWeight: FontWeight.medium,
    lineHeight: Spacing.xLarge3,
    fontFamily: Fonts.workSans
  },
  topDisableTabText: {
    color: Color.aquaMarine1,
    fontSize: FontSizes.fontLarge2,
    fontWeight: FontWeight.medium,
    lineHeight: Spacing.xLarge3,
    fontFamily: Fonts.workSans
  },
});

export default globalStyles;
