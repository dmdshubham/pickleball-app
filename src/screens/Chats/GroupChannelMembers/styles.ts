import {
  Alignment,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    title: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium3,
      marginLeft: Spacing.large2,
    },
    searchContainer: {
      padding: Spacing.medium4,
      paddingBottom: Spacing.xxSmall,
      backgroundColor: theme.colors.background,
    },
    searchBox: {
      height: Height.height48,
    },
    searchTitle: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontMedium1,
      marginLeft: Spacing.large2,
    },
    subView: {
      flexGrow: Spacing.xSmall1,
      padding: Spacing.medium4,
      backgroundColor: theme.colors.background,
    },
    userItem: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium4,
      backgroundColor: theme.colors.background,
      paddingTop: Spacing.medium2,
    },
    name: {
      fontSize: Spacing.medium4,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
    },
  });
