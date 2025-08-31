import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Position,
  Radius,
  Spacing,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { rw } from '@utils/commonUtils';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof DarkTheme | typeof LightTheme) =>
  StyleSheet.create({
    headerContainer: {
      backgroundColor: theme.colors.scheduleHeader,
      paddingHorizontal: rw(Spacing.medium4),
      paddingVertical: rw(Spacing.large1),
      borderTopLeftRadius: BorderRadius.large2,
      borderTopRightRadius: BorderRadius.large2,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    bottomSheetContainer: {
      paddingHorizontal: Spacing.xxSmall,
      overflow: Overflow.HIDDEN,
      height: Percentages.percent92,
    },
    titleTextStyle: {
      width: Percentages.percent80,
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Height.height24,
      color: theme.colors.text,
    },
    closeButtonStyle: {
      padding: rw(Spacing.small1),
      alignSelf: Alignment.flex_start,
    },
    scannerContainer: {
      flex: Flex.flex1,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    bottomDescriptionText: {
      flex: Flex.flexPoint5,
      alignItems: Alignment.center,
      paddingHorizontal: rw(Spacing.medium4),
    },
    scanCameraStyle: {
      height: rw(Dimension.dimension230),
      width: rw(Dimension.dimension230),
      overflow: Overflow.HIDDEN,
      alignSelf: Alignment.center,
    },
    alignTheCodeText: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontLarge2,
      lineHeight: Height.height32,
      color: theme.colors.text,
      textAlign: Alignment.center,
    },
    overlayContainer: {
      position: Position.absolute,
      height: rw(Dimension.dimension260),
      width: rw(Dimension.dimension260),
    },
    corner: {
      position: Position.absolute,
      height: rw(Dimension.xSmall4),
      width: rw(Dimension.xSmall4),
      borderColor: theme.colors.primary,
      borderWidth: BorderWidth.small2,
    },
    topLeft: {
      top: Spacing.xxSmall,
      left: Spacing.xxSmall,
      borderTopLeftRadius: Radius.radius20,
      borderRightWidth: BorderWidth.extraSmall,
      borderBottomWidth: BorderWidth.extraSmall,
    },
    topRight: {
      top: Spacing.xxSmall,
      right: Spacing.xxSmall,
      borderTopRightRadius: Radius.radius20,
      borderLeftWidth: BorderWidth.extraSmall,
      borderBottomWidth: BorderWidth.extraSmall,
    },
    bottomLeft: {
      bottom: Spacing.xxSmall,
      left: Spacing.xxSmall,
      borderBottomLeftRadius: Radius.radius20,
      borderTopWidth: BorderWidth.extraSmall,
      borderRightWidth: BorderWidth.extraSmall,
    },
    bottomRight: {
      bottom: Spacing.xxSmall,
      right: Spacing.xxSmall,
      borderBottomRightRadius: Radius.radius20,
      borderTopWidth: BorderWidth.extraSmall,
      borderLeftWidth: BorderWidth.extraSmall,
    },
    cameraWrapper: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      position: Position.relative,
      flex: Flex.flex1,
    },
  });
