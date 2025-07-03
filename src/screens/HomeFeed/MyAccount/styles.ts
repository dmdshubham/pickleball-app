import {
  Alignment,
  Flex,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeArea: {
      flex: Flex.flex1,
      backgroundColor: theme.colors.background,
    },
    pageContainer: {
      flex: Flex.flex1,
      justifyContent: Alignment.space_between,
      paddingHorizontal: Spacing.large3,
      backgroundColor: theme.colors.background,
    },
    listContent: {
      paddingBottom: Spacing.large2,
    },
    versionContainer: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      paddingVertical: Spacing.medium1,
      marginBottom: Spacing.medium1,
    },
    versionText: {
      fontSize: FontSizes.fontMedium3,
      lineHeight: Spacing.large3,
      fontFamily: Fonts.workSansMedium,
    },
     headerStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      color: theme.colors.text,
      lineHeight: Spacing.large3,
      marginVertical: Spacing.medium4,
      marginLeft: Spacing.medium4,
    },
  });
