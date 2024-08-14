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
  container: { flex: 1, marginHorizontal: Spacing.large3 },
  textStyle: {
    color: Color.white,
    fontSize: FontSizes.fontMedium3,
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
  crossIconStyle: { alignSelf: Alignment.flex_end, marginTop: Spacing.medium4 },
  marginBottom56: { marginBottom: Height.height56 },
});
