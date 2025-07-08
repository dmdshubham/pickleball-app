import {
  Alignment,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    menuContainer: {
      backgroundColor: theme.colors.background,
      paddingVertical: Spacing.small4,
    },
    menuItem: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingRight: Spacing.medium1,
      paddingVertical: Spacing.medium4,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: Color.dimGray,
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
    notificationIconView: {
      height: Spacing.xLarge2,
      width: Spacing.xLarge2,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
  });
