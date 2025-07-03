import {
  Alignment,
  Color,
  Dimension,
  Height,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flexGrow: Dimension.xxxxSmall2,
      flex: Dimension.xxxxSmall2,
      gap: Spacing.large2,
    },
    constainerBg: {},
    headerContainer: {
      backgroundColor: theme.colors.borderLine,
      paddingVertical: Spacing.small2,
      paddingHorizontal: Spacing.medium1,
      height: Height.height48,
      justifyContent: Alignment.center,
    },
    itemContainer: { padding: Spacing.medium2, gap: Spacing.medium2 },
    editButtonAlign: {
      alignItems: Alignment.center,
      paddingTop: Spacing.medium1,
      marginBottom: Spacing.medium1,
    },
    buttonPadding: {
      paddingHorizontal: Spacing.xxLarge3,
    },
    contentContainer: {
      paddingHorizontal: Spacing.large3,
      alignItems: Alignment.center,
    },
    marginTop4: {
      marginTop: Spacing.small2,
    },
    gap12: {
      gap: Spacing.medium2,
    },
  });
