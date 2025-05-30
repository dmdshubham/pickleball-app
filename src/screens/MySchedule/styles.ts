import {
  Alignment,
  Color,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  headerContainer: {
    backgroundColor: Color.chineseBlack,
    height: Height.height80,
  },
  headerTitle: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontLarge2,
    lineHeight: Height.height32,
    color: Color.white,
    marginLeft: Spacing.small4,
  },
  sectionHeader: {
    height: Height.height48,
  },
  separatorView: {
    height: Height.height1,
    backgroundColor: Color.arcticLime,
  },
  emptyStateText: {
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large3,
    textAlign: Alignment.center,
  },
  emptyStateView: {
    height: Height.height100,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  contentContainerStyle: {
    paddingBottom: Spacing.xxxxLarge3,
  },
});
