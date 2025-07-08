import {
  Alignment,
  BorderWidth,
  FlexDirection,
  Fonts,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    menuItem: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingRight: Spacing.medium1,
      paddingVertical: Spacing.medium4,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: theme.colors.cardLocationBg,
    },
    rowCenter: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    menuTextStyle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: Spacing.medium4,
      marginLeft: Spacing.large2,
    },
    menuSubTextStyle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: Spacing.medium4,
      marginLeft: Spacing.large2,
    },
    menuIconView: {
      height: Spacing.xLarge2,
      width: Spacing.xLarge2,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
  });
