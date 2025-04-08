import { StyleSheet } from 'react-native';
import {
  Color,
  BorderWidth,
  Alignment,
  windowWidth,
  Flex,
  Height,
  Fonts,
  Spacing,
  FontSizes,
} from '../../constants/common';

export const styles = StyleSheet.create({
  topTabItemStyle: {
    flex: Flex.flex1,
    paddingVertical: Spacing.small2
  },
  selectedBlackBg: {
    borderBottomWidth: BorderWidth.extraSmall3,
    borderColor: Color.arcticLime,
  },
  alignment: {
    flex: Flex.flex1,
    width: windowWidth / 3,
    height: Height.height45,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  topTabText: {
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Height.height24,
    fontFamily: Fonts.workSansSemiBold,
    justifyContent:Alignment.center,
    alignItems:Alignment.center
  },
  topDisableTabText: {
    color: Color.aquaMarine1,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Height.height24,
    fontFamily: Fonts.workSansBold,
    justifyContent:Alignment.center,
    alignItems:Alignment.center
  },
});
