import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  Spacing,
} from '@constants/common';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({  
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
    backgroundColor: theme.colors.textInActive,
  },
  toggleCircleAlignment:{
    alignSelf:Alignment.flex_end
  }
});