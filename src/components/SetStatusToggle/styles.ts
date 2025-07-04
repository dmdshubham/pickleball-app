import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  FlexDirection,
  Spacing,
  windowWidth,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      marginTop: Spacing.large2,
    },
    toggleView: {
      height: rw(Dimension.xxSmall3),
      width: rw(Dimension.xSmall4),
      borderRadius: BorderRadius.medium2,
      justifyContent: Alignment.center,
      paddingHorizontal: Spacing.small1,
      backgroundColor: Color.lightGrey,
    },
    toggleEnabledStyle: {
      backgroundColor: theme.colors.primary,
    },
    toggleCircle: {
      height: rw(Dimension.xxSmall1),
      width: rw(Dimension.xxSmall1),
      borderRadius: rw(Dimension.xxSmall1) / Spacing.small1,
      backgroundColor: theme.colors.buttonText,
    },
    toggleCircleAlignment: {
      alignSelf: Alignment.flex_end,
    },
  });
