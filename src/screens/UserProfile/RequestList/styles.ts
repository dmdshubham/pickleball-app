import { StyleSheet } from 'react-native';
import {
  Color,
  Flex,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';

export const styles = StyleSheet.create({
  safeAreaStyle: {
    backgroundColor: Color.chineseBlack,
    flexGrow: Flex.flex1,
  },
  searchView: {
    marginHorizontal: Spacing.medium4,
    marginTop: Spacing.medium4,
  },
  marginBottom200: { marginBottom: Spacing.xxSmall },
  contentStyle: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Height.height24,
    color: Color.white,
  },
  headerStyle: {
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansSemiBold,
    color: Color.arcticLime,
    lineHeight: Spacing.large3,
    marginTop: Spacing.medium4,
    marginLeft: Spacing.medium4,
  },
});
