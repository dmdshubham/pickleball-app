import {
  Alignment,
  BorderWidth,
  Color,
  CountInt,
  Dimension,
  FlexDirection,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof DarkTheme | typeof LightTheme) =>
  StyleSheet.create({
    container: {
      flexDirection: FlexDirection.row,
    },
    imageWrapper: {
      borderWidth: BorderWidth.extraSmall1,
      borderColor: theme.colors.borderWhite,
      overflow: Overflow.HIDDEN,
    },
    defaultImage: {
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      borderRadius: Dimension.xSmall3 / 2,
      height: Dimension.xSmall3,
      width: Dimension.xSmall3,
      backgroundColor: Color.lightGrey,
    },
    smallImageWrapper: {
      borderWidth: CountInt.count0,
      backgroundColor: theme.colors.background,
    },
  });
