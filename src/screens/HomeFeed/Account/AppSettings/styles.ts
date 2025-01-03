import {
  Alignment,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
} from '@constants/common';
import { DarkTheme } from '@react-navigation/native';
import { LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    viewContainer: { 
      height: Percentages.hundred,
      backgroundColor: theme.colors.background
    },
    mainView: {
      marginHorizontal: Spacing.medium4,
      paddingVertical: Spacing.medium4,
      borderBottomWidth: BorderWidth.small1,
      borderColor: Color.dimGray,
    },
    subView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingVertical: Spacing.medium4,
    },
    paddingV: {
      paddingVertical: Spacing.xxSmall,
    },
    marginL: {
      marginLeft: Spacing.medium2,
    },
    rowItems: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    textStyle: {
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.large3,
      fontFamily: Fonts.workSansMedium,
    },
  });
