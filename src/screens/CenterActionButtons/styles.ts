import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  Dimension,
  Alignment,
  FlexDirection,
  Height,
  Position,
  Percentages,
  CountInt,
  windowWidth,
  BorderWidth,
  zIndex,
  Width,
  PointValue,
  Radius,
  Elevation,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rw } from '@utils/commonUtils';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      justifyContent: Alignment.flex_end,
      width: Percentages.hundred,
      height: Percentages.hundred,
      zIndex: CountInt.count1,
      position: Position.absolute,
      bottom: rw(Spacing.spacing100),
    },
    buttonContainer: {
      flexDirection: FlexDirection.row,
      backgroundColor: theme.colors.primary,
      borderRadius: BorderRadius.large6,
      paddingHorizontal: Spacing.medium2,
      marginBottom: Spacing.xLarge1,
      alignItems: Alignment.center,
      height: Height.height56,
      marginHorizontal: Spacing.large3,
    },
    buttonText: {
      marginLeft: Spacing.medium4,
    },
    messageIcon: {
      color: theme.colors.background,
      marginRight: Dimension.xxxSmall2,
    },
    tabViewContainer: {
      position: Position.absolute,
      width: windowWidth,
      alignItems: Alignment.center,
      bottom: -rw(Spacing.spacing100),
    },
    tabContainer: {
      width: windowWidth,
      height: Dimension.xxLarge2,
      backgroundColor: Color.transparent,
    },
    svgStyle: {
      position: Position.absolute,
      bottom: Spacing.xxSmall,
    },
    fabButton: {
      position: Position.absolute,
      alignSelf: Alignment.center,
      bottom: Spacing.xxxLarge4,
      width: Dimension.xLarge1,
      height: Dimension.xLarge1,
      backgroundColor: theme.colors.primary,
      borderRadius: Dimension.xSmall2,
      borderWidth: BorderWidth.small2,
      borderColor: theme.colors.primary,
      zIndex: zIndex.zIndex10,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    shadowWrapper: {
      shadowColor: Color.black,
      shadowOffset: {
        width: Width.width0,
        height: Height.height1,
      },
      shadowOpacity: PointValue.point2,
      shadowRadius: Radius.radius5,
      elevation: Elevation.elevation5,
      position: Position.absolute,
      bottom: Spacing.xxSmall,
    },
    iconWrapper: {
      marginLeft: Spacing.small2,
    },
  });
