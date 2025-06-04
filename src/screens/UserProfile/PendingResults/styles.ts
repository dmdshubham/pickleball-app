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
  headText: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    color: Color.arcticLime,
  },
  descText: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    lineHeight: Height.height24,
    marginTop: Spacing.medium1,
  },
  marginTopL2: {
    marginTop: Spacing.large2,
  },
  listContainer: {
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.large2,
    paddingTop: Spacing.large2,
    backgroundColor: Color.jetBlack,
  },
});
