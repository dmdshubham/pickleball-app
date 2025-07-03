import {
  Alignment,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Length,
  Percentages,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      borderColor: theme.colors.linkColor,
      borderWidth: Length.length1,
      width: Percentages.percent70,
      borderRadius: Spacing.large3,
    },
    txt: {
      marginLeft: Spacing.small4,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.large3,
      color: theme.colors.text,
    },
  });
