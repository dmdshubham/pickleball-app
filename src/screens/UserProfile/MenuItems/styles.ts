import {
  Alignment,
  BorderRadius,
  BorderWidth,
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
  menuItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingVertical: Spacing.medium2,
    borderBottomWidth: BorderWidth.small1,
    borderBottomColor: Color.dimGray,
  },
  count: {
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    marginRight: Spacing.small4,
  },
  label: {
    color: Color.lightGrey,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Height.height20,
    flex: Flex.flex1,
  },
  settingItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingVertical: Spacing.small4,
  },
  menuOptionItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginBottom: Spacing.medium4,
  },
  ghostIconContainer: {
    marginRight: Spacing.small4,
  },
  menuOptionIcon: {
    marginRight: Spacing.large3,
  },
  menuOptionlabel: {
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Height.height20,
    flex: Flex.flex1,
  },
  duprMenuOptionItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginVertical: Spacing.small2,
    padding: Spacing.small4,
    borderRadius: BorderRadius.medium2,
    backgroundColor: Color.shadedGray,
  },
  duprCount: {
    color: Color.white,
    fontFamily: Fonts.workSansRegular,
    fontSize: FontSizes.fontMedium1,
    width: Spacing.xxxxLarge2,
    textAlign: Alignment.right
  },
  selfRating: {
    color: Color.arcticLime,
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontSmall4,
  },
});
