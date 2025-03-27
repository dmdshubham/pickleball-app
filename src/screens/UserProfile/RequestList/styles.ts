import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderWidth,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';

export const styles = StyleSheet.create({
  safeAreaStyle: {
    backgroundColor: Color.black,
  },
  searchView: {
    marginHorizontal: Spacing.large3,
    marginTop: Spacing.large3,
  },
  marginBottom200: { marginBottom: Spacing.spacing198 },
  contentStyle: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Height.height24,
    color: Color.white,
  },
});
