import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { rw } from '@utils/commonUtils';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof DarkTheme | typeof LightTheme) =>
  StyleSheet.create({
    overlay: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: Color.rgbaBlack,
      justifyContent: Alignment.center,
    },
    bottomSheet: {
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.large2,
      paddingHorizontal: Spacing.large3,
      paddingTop: Spacing.large1,
      paddingBottom: Spacing.large3,
      width: Percentages.percent90,
      alignSelf: Alignment.center,
    },
    btnLogin: {
      marginTop: Spacing.medium4,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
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
    topRowContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.flex_start,
    },
    filledButtonStyle: {
      marginBottom: Spacing.medium4,
    },
    inviterUserWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.medium2,
    },
    inviterUserImage: {
      height: rw(Dimension.xSmall3),
      width: rw(Dimension.xSmall3),
      borderRadius: rw(Dimension.xSmall3) / Spacing.small1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.textActive,
      marginRight: rw(Spacing.medium2),
    },
    dateTextRowWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: rw(Spacing.medium2),
      marginBottom: rw(Spacing.small4),
    },
    playersRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginBottom: rw(Spacing.medium2),
    },
    youAreInviteText: {
      width: Percentages.percent85,
    },
  });
