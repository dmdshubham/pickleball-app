import {
  Alignment,
  Color,
  Flex,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    headerContainer: {
      backgroundColor: theme.colors.background,
      height: Height.height80,
      borderBottomColor: Color.transparent,
    },
    headerTitle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontLarge2,
      lineHeight: Height.height32,
      color: theme.colors.text,
    },
    sectionHeader: {
      height: Height.height48,
      backgroundColor: theme.colors.scheduleHeader,
      borderBottomColor: Color.transparent,
    },
    separatorView: {
      height: Height.height1,
      backgroundColor: theme.colors.scheduleSeparator,
    },
    emptyStateText: {
      color: theme.colors.text,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.large3,
      textAlign: Alignment.center,
    },
    emptyStateView: {
      height: Height.height100,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    contentContainerStyle: {
      paddingBottom: Spacing.xxxxLarge3,
      flexGrow: Flex.flex1,
    },
  });
