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
  listMainStyle: {
    marginHorizontal: Spacing.medium4,
  },
  flatlistStyle: {
    gap: Spacing.medium4,
  },
  noGameView: {
    flex: Dimension.xxxxSmall2,
    marginTop: Spacing.xLarge2
  }
});

export default styles;
