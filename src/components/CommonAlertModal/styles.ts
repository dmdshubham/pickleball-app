import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { rw } from '@utils/commonUtils';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof DarkTheme | typeof LightTheme) =>
  StyleSheet.create({
    alertText: {
      color: theme.colors.textActive,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Spacing.large3,
    },
    overlay: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: Color.rgbaBlack,
      justifyContent: Alignment.center,
    },
    bottomSheet: {
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.large2,
      padding: rw(Spacing.large3),
      width: Percentages.percent90,
      alignSelf: Alignment.center,
    },
    btnLogin: {
      marginTop: Spacing.medium4,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    spacing16: {
      marginRight: Spacing.medium4,
    },
    blurViewStyle: {
      position: Position.absolute,
      top: Spacing.xxSmall,
      left: Spacing.xxSmall,
      bottom: Spacing.xxSmall,
      right: Spacing.xxSmall,
      backgroundColor: Color.blurBackground,
    },
    blurContainer: {
      flex: Flex.flex1,
      justifyContent: Alignment.center,
    },
    buttonColumnContainer: {
      flexDirection: FlexDirection.columnReverse,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
    },
    filledButtonStyle: {
      marginBottom: Spacing.medium4,
    },
    closeButton: {
      position: Position.absolute,
      right: Spacing.medium4,
      top: Spacing.medium4,
    },
  });
