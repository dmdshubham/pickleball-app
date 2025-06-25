import { Flex } from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: Flex.flex1,
      backgroundColor: theme.colors.background,
    },
    webview: {
      flex: Flex.flex1,
    },
  });
