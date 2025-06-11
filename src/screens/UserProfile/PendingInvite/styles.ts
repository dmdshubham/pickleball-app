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
  contentStyle: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Height.height24,
    color: Color.white,
  },
  marginBottom100: { marginBottom: Spacing.xxSmall },
  headerStyle: {
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansSemiBold,
    color: Color.arcticLime,
    lineHeight: Spacing.large3,
    marginTop: Spacing.medium4,
    marginLeft: Spacing.medium4,
  },
});
