import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';

export const styles = StyleSheet.create({
  safeAreaStyle: {
    backgroundColor: Color.black,
    flexGrow: 1,
  },
  contentStyle: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Height.height24,
    color: Color.white,
  },
  marginBottom200: { marginBottom: Spacing.spacing198 },
});
