import { StyleSheet } from 'react-native';
import { Color, Dimension, Fonts, FontSizes, Percentages, Spacing } from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
  },
  subContainer: {
    paddingHorizontal: Spacing.medium4,
    marginTop: Spacing.medium4,
  },
  bottomSpace: {
    height: Dimension.xxxLarge1,
    backgroundColor: Color.black,
  },
  contentTextStyle: {
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansSemiBold,
    lineHeight: FontSizes.fontMedium3,
    marginBottom: Spacing.small5,
  },
  alertBoxContainer: {
    width: Percentages.percent85,
  },
   
});
