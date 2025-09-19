import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  Percentages,
  BorderRadius,
  Dimension,
  Thickness,
  Alignment,
  FlexDirection,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    centeredView: {
      flex: Spacing.xSmall1,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    modalView: {
      width: Percentages.percent90,
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.medium4,
      shadowColor: Color.black,
      shadowOffset: {
        width: Dimension.xxxxSmall1,
        height: Spacing.small1,
      },
      shadowOpacity: 0.2,
      shadowRadius: BorderRadius.small2,
      elevation: Thickness.large1,
    },
    topImg: {
      alignItems: Alignment.center,
    },
    textView: {
      padding: Spacing.medium4,
    },
    crossIcon: {
      alignItems: Alignment.flex_end,
      paddingLeft: Spacing.small4,
    },

    subHead: {
      marginVertical: Spacing.medium4,
    },
    btnLogin: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    buttonView: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_around,
    },
    buttonWidth: { width: Percentages.percent45 },
  });
