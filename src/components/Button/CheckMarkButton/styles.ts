import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    button: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      backgroundColor: theme.colors.background,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.text,
      borderRadius: BorderRadius.large4,
      height: Dimension.medium2,
      paddingHorizontal: Spacing.medium4,
    },
    buttonSelected: {
      backgroundColor: Color.iris,
      borderColor: Color.iris,
    },
    textWithIcon: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      width: Percentages.hundred,
      alignItems: Alignment.center,
    },
    queIconContainer: {
      backgroundColor: theme.colors.linkColor,
      width: Dimension.xSmall1,
      height: Dimension.xSmall1,
      borderRadius: BorderRadius.medium4,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      marginLeft: Spacing.small4,
    },
    queIconContainerSelected: {
      backgroundColor: Color.white,
    },
    checkContainer: {
      width: Dimension.xSmall1,
      height: Dimension.xSmall1,
      borderRadius: BorderRadius.medium2,
      borderWidth: BorderWidth.small1,
      borderColor: Color.white,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
    checkContainerSelected: {
      backgroundColor: theme.colors.background,
      borderWidth: BorderWidth.extraSmall,
    },
    tooltipWrapper: {
      position: Position.absolute,
    },
    tooltipContent: {
      backgroundColor: theme.colors.searchInputBackground,
      borderColor: Color.white,
      borderWidth: BorderWidth.small1,
      borderRadius: BorderRadius.small4,
    },
    tooltipArrow: {
      borderTopColor: Color.white,
      borderLeftColor: Color.transparent,
      borderRightColor: Color.transparent,
    },
  });
