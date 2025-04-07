import {
  Alignment,
  BorderWidth,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Length,
  Percentages,
  ResizeMode,
  Spacing,
  windowWidth,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { DimensionValue, StyleSheet } from 'react-native';

export default StyleSheet.create({
  card: {
    width: windowWidth / Length.length2 - Spacing.large3,
    backgroundColor: Color.chineseBlack2,
    borderRadius: Spacing.large3,
    overflow: Overflow.HIDDEN,
    marginVertical: Spacing.small4,
    alignSelf: Alignment.center,
    borderWidth: BorderWidth.extraSmall03,
    borderColor: Color.aquaMarine1,
  },
  containerView: {
    flex: Flex.flex1,
    paddingHorizontal: Spacing.medium2,
    paddingVertical: Spacing.small4,
  },
  imageView: {
    width: Percentages.hundred as DimensionValue,
    height: Height.height120,
    resizeMode: ResizeMode.contain,
    backgroundColor: Color.white,
    paddingVertical: Spacing.small5,
  },
  logo: {
    flex: Flex.flex1,
    resizeMode: ResizeMode.contain,
  },
  name: {
    fontFamily: Fonts.workSansSemiBold,
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Height.height24,
  },
  infoContainer: {
    marginVertical: Spacing.small5,
  },
  infoItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginBottom: Spacing.small5,
  },
  infoText: {
    fontFamily: Fonts.workSansRegular,
    color: Color.white,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Height.height20,
  },
});
