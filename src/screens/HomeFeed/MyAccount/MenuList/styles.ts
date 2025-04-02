import {
  Alignment,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  textStyle: {
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large3,
    fontFamily: Fonts.workSansMedium,
  },
  menuStyle: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    height: Height.height56,
    borderBottomWidth: BorderWidth.small1,
    borderColor: Color.aquaMarine1,
  },
  marginLeft8: { marginRight: Spacing.small4 },
});
