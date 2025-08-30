import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  Flex,
  Position,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    overlay: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.popupBgColor,
      justifyContent: Alignment.flex_end,
    },
    whiteBg: {
      backgroundColor: Color.white,
    },
    bottomSheet: {
      backgroundColor: theme.colors.background,
      borderTopLeftRadius: BorderRadius.large2,
      borderTopRightRadius: BorderRadius.large2,
      paddingHorizontal: Spacing.medium4,
    },
    blurViewStyle: {
      position: Position.absolute,
      top: Spacing.xxSmall,
      left: Spacing.xxSmall,
      bottom: Spacing.xxSmall,
      right: Spacing.xxSmall,
      backgroundColor: Color.rgbaBlack,
    },
    gestureHandlerStyle: {
      flex: Flex.flex1,
      justifyContent: Alignment.flex_end,
    },
  });
