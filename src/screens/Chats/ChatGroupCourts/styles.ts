import { Color, Dimension, Fonts, FontSizes, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  safeAreaStyle: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.chineseBlack,
  },
  title: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    color: Color.white,
    marginLeft: Spacing.large2,
  },
  subContainer: {
    marginTop: Spacing.large3,
    flex: Dimension.xxxxSmall2,
  },
  listView: {
    paddingBottom: Dimension.xxSmall1,
    paddingHorizontal: Spacing.medium4,
  },
  paddingH12: {
    paddingHorizontal: Spacing.medium2
  }
});

export default styles;
