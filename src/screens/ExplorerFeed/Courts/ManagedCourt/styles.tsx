import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Height,
  Spacing,
  windowHeight,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    mainContainer: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.background,
    },

    subContainer: {
      marginTop: Dimension.xxSmall1,
      marginHorizontal: Spacing.medium4,
    },
    listView: {
      height: windowHeight - Height.height100,
      paddingHorizontal: Spacing.medium4,
      paddingBottom: Dimension.xxSmall1,
      flex: Dimension.xxxxSmall2,
    },
    TextRowWrapper: {
      flexDirection: FlexDirection.row,
      paddingHorizontal: Spacing.large1,
      justifyContent: Alignment.space_between,
      paddingBottom: Dimension.xxSmall1,
    },
    checkItemContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
  });
