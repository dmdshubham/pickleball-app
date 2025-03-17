import {
  Color,
  Flex,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const selectFormatStyles = StyleSheet.create({
  safeAreaContainer: {
    backgroundColor: Color.chineseBlack,
  },
  headerContainerStyle: {
    backgroundColor: Color.chineseBlack,
  },
  headerTitleStyle: {
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
  },
  parentContainer: {
    backgroundColor: Color.black,
    flex: Flex.flex1,
  },
  renderItemStyle: { paddingHorizontal: Spacing.medium4 },
  separatorHeight: {
    height: Height.height16,
  },
  formatsListStyle: {
    paddingVertical: Spacing.large3,
  },
});
