import { Color, Dimension, Fonts, FontSizes, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const HeightWidth = {
  profilePic: Spacing.spacing216,
};

const styles = StyleSheet.create({
  safeAreaStyle: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.chineseBlack,
  },
  title: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    color: Color.white,
  },
  editText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.arcticLime,
  },
});

export default styles;
