import { StyleSheet } from 'react-native';
import { Color, Dimension, Fonts, FontSizes, Percentages, Spacing } from '@constants/common';
import { LightTheme,DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) => StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    backgroundColor: theme.colors.background,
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
