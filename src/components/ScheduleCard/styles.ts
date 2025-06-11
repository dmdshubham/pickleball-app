import {
  Alignment,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
  Width,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  card: {
    backgroundColor: Color.jetBlack,
    padding: Spacing.medium4,
    height: Height.height132,
  },
  rowBetween: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.flex_start,
  },
  leftColumn: {
    alignItems: Alignment.flex_start,
    width: Width.width40,
  },
  middleColumn: {
    flex: Flex.flex1,
    paddingLeft: Spacing.medium1,
  },
  rightIcon: {
    alignItems: Alignment.flex_end,
  },
  day: {
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    textAlign: Alignment.center,
    width: Width.width40,
  },
  date: {
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Height.height24,
    alignSelf: Alignment.center,
    textAlign: Alignment.center,
    width: Width.width40,
  },
  gameName: {
    color: Color.softViolet,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
  },
  location: {
    color: Color.white,
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontMedium1,
    marginTop: Spacing.small1,
  },
  detailsRow: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.flex_end,
    marginTop: Spacing.medium4,
  },
  timeColumn: {
    width: Width.width50,
    alignItems: Alignment.center,
    paddingRight: Spacing.medium1,
  },
  organizerColumn: {
    flex: Flex.flex1,
  },
  time: {
    color: Color.white,
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Height.height20,
    textAlign: Alignment.center,
  },
  organizer: {
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
  },
  label: {
    color: Color.white,
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontMedium1,
  },
  status: {
    color: Color.arcticLime,
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontMedium1,
  },
  rightAuto: {
    marginRight: Height.height10,
  },
  lockIconView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
});
