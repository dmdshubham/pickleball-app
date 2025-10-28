import { Alignment, Flex, Spacing } from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rh } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
  top?: number,
) =>
  StyleSheet.create({
    container: {
      flex: Spacing.xSmall1,
      backgroundColor: theme.colors.safeAreaViewBackground,
      paddingTop: top,
    },
    joinButton: {
      marginBottom: rh(Spacing.medium2),
      marginTop: rh(Spacing.small4),
      alignSelf: Alignment.center,
    },
    flex1: {
      flex: Flex.flex1,
    },
  });
