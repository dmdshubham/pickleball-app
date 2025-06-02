import {
  Alignment,
  Color,
  Flex,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: Flex.flex1,
    backgroundColor: Color.chineseBlack,
  },
  pageContainer: {
    flex: Flex.flex1,
    justifyContent: Alignment.space_between,
    paddingHorizontal: Spacing.large3,
    backgroundColor: Color.jetBlack,
  },
  listContent: {
    paddingBottom: Spacing.large2,
  },
  versionContainer: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    paddingVertical: Spacing.medium1,
    marginBottom: Spacing.medium1,
  },
  versionText: {
    color: Color.white,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
    fontFamily: Fonts.workSansMedium,
  },
  headerContainer: {
    backgroundColor: Color.chineseBlack,
  },
  headerTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
  },
});
