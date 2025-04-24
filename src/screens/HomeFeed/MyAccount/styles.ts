import {
  Alignment,
  Color,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Color.black,
  },
  pageContainer: {
    flex: 1,
    justifyContent: Alignment.space_between,
    marginHorizontal: Spacing.large3,
  },
  listContent: {
    paddingBottom: Spacing.large2,
  },
  versionContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.medium1,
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
    marginLeft: Spacing.large2,
  },
});
