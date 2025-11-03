import {
  Alignment,
  BorderRadius,
  Color,
  FlexDirection,
  Height,
  Percentages,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    linkContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      borderColor: Color.dimGray,
      paddingBottom: Spacing.small4,
      marginTop: Spacing.small3,
    },
    rowCenter: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    linkText: {
      marginLeft: Spacing.small4,
      width: Percentages.percent80,
    },
    iconButton: {
      borderRadius: BorderRadius.extraLarge, 
      backgroundColor: theme.colors.primary, 
      padding: Spacing.medium4,
      height: Height.height0,
      width: Height.height0,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },

    titleContainer: {
      justifyContent: Alignment.space_between,
      flexDirection: FlexDirection.row,
      paddingBottom: Spacing.medium3,
    },
  });
