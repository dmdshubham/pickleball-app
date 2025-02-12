import { StyleSheet } from 'react-native';
import { Alignment } from '../../../../constants/common';
import { baseTextStyle } from '@components/Footer';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    textWrapper: { alignItems: Alignment.center },
    linkStyles: { color: theme.colors.linkColor, ...baseTextStyle },
  });
