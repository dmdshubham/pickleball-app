import { Alignment, Color, Dimension, Spacing, textDecorationLine } from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyle = (theme: typeof LightTheme | typeof DarkTheme) => StyleSheet.create({
  container: {
    flex: Dimension.xxxxSmall2,
    justifyContent:Alignment.center,
    alignItems:Alignment.center,
  },
  textStyle:{
    marginTop: Spacing.medium1,
    textAlign: Alignment.center,
  },
  subContainer: {
    alignItems: Alignment.center,
    padding: Spacing.large3,
  },
  textStyle2: {
    color: Color.iris,
    textDecorationLine: textDecorationLine.underline,
    marginTop: Spacing.medium1,
  },
});
