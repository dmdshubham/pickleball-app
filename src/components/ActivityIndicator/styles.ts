import { Alignment, Color } from '@constants/common';
import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({ 
  container: {
    flex: 1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: theme.colors.background,
  },
});
