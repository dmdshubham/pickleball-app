import {
  Alignment,
  Color,
  FlexDirection,
  Percentages,
  Spacing,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    accessDeniedTextContainer: {
      backgroundColor: theme.colors.searchInputBackground,
      padding: rw(Spacing.medium4),
      marginHorizontal: rw(Spacing.medium4),
      flexDirection: FlexDirection.row,
      borderRadius: Spacing.medium4,
      justifyContent: Alignment.space_between,
    },
    enableLocationBtnContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.flex_end,
      width: Percentages.percent50,
      alignItems: Alignment.center,
    },
    buttonStyle: {
      paddingVertical: rw(Spacing.small3),
      paddingHorizontal: rw(Spacing.medium1),
      height: 'auto',
    },
    textStyle: {
      width: Percentages.percent50,
      lineHeight: rw(Spacing.large1),
    },
  });
