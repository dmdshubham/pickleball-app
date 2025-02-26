import {
  Color,
  Dimension,
  FlexDirection,
  Spacing,
  Alignment,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.background,
    },
    bottomTexts: {
      flexDirection: FlexDirection.row,
      justifyContent: 'space-between',
      marginVertical: Spacing.xLarge2,
    },
    topViewContainer: {
      paddingHorizontal: Spacing.large3,
      marginBottom: Spacing.large3,
    },
    accessDeniedTextContainer: {
      backgroundColor: theme.colors.searchInputBackground,
      padding: Spacing.large2,
    },
    enableLocationBtnContainer: {
      paddingTop: Spacing.medium3,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.flex_end,
    },
    radiusContaier: {
      flex: Spacing.spacingPoint2,
    },
  });
