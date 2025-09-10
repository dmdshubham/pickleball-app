import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  Flex,
  Height,
  Position,
  Spacing,
  zIndex,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    overlay: {
      flex: Dimension.xxxxSmall2,
      justifyContent: Alignment.flex_end,
      backgroundColor:Color.blurBackground,
    },
    whiteBg: {
      backgroundColor: Color.white,
    },
    bottomSheet: {
      backgroundColor: theme.colors.background,
      borderTopLeftRadius: BorderRadius.large2,
      borderTopRightRadius: BorderRadius.large2,
      paddingHorizontal: Spacing.medium4,
      paddingTop: Spacing.large2,
    },
    blurViewStyle: {
      position: Position.absolute,
      top: Spacing.xxSmall,
      left: Spacing.xxSmall,
      bottom: Spacing.xxSmall,
      right: Spacing.xxSmall,
    },
    gestureHandlerStyle: {
      flex: Flex.flex1,
      justifyContent: Alignment.flex_end,
    },
    closeIcon: {
      position: Position.absolute,
      top: Spacing.xxSmall,
      right: Spacing.medium4,
      zIndex: zIndex.zIndex1,
      backgroundColor: Color.white,
      borderRadius: BorderRadius.extraLarge,
      padding: Spacing.small1,
    },
    container:{
      bottom: Height.height300,
    }
    
  });
