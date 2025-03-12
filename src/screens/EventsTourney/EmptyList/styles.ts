import {
  Alignment,
  BorderRadius,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    backgroundColor: Color.chineseBlack2,
    paddingVertical: Spacing.medium4,
    paddingHorizontal: Spacing.large3,
  },
  infoContent: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginTop: Spacing.small5,
    justifyContent: Alignment.space_between,
  },
  title: {
    fontFamily: Fonts.workSansSemiBold,
    color: Color.white,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Height.height24,
  },
  message: {
    flex: Flex.flexPoint7,
    fontFamily: Fonts.workSansRegular,
    color: Color.white,
    fontSize: FontSizes.fontSmall2,
    lineHeight: Height.height16,
  },
  button: {
    backgroundColor: Color.arcticLime,
    paddingHorizontal: Spacing.medium2,
    height: Height.height26,
    borderRadius: BorderRadius.medium2,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  buttonText: {
    fontFamily: Fonts.workSansSemiBold,
    color: Color.black,
    fontSize: FontSizes.fontSmall2,
    lineHeight: Height.height20,
  },
});
