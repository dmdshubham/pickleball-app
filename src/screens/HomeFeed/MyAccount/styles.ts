import {
  Alignment,
  Color,
  Dimension,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: { flex: Dimension.xxxxSmall2, backgroundColor: Color.black },
  container: { flex: 1, marginHorizontal: Spacing.large3 },
  crossIconStyle: { alignSelf: Alignment.flex_end, marginTop: Spacing.medium4 },
  marginBottom56: {
    marginBottom: Height.height56,
    width: Percentages.percent80,
  },
  deleteAccountView: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  deleteAccountTxt: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
    color: Color.arcticLime,
  },
  versioncontainer: {
    flex: Dimension.xxxxSmall2,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    paddingTop: Spacing.xxxLarge4,
    paddingBottom: Spacing.large1,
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
