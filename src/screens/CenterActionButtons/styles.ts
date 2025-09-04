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
  windowWidth,
  BorderWidth,
  zIndex,
  Width,
  PointValue,
  Radius,
  Flex,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rw } from '@utils/commonUtils';
import { isiOS } from '@constants/platform';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      justifyContent: Alignment.flex_end,
      flex: Flex.flex1,
      backgroundColor: theme.colors.background,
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
      flex: Flex.flexPoint2,
      backgroundColor: Color.transparent,
      width: windowWidth,
      alignItems: Alignment.center,
      justifyContent: Alignment.flex_end,
    },
    tabContainer: {
      width: windowWidth,
      height: isiOS ? Dimension.xxLarge2 : Dimension.xLarge2,
      backgroundColor: Color.transparent,
      position: Position.absolute,
    },
    fabButton: {
      position: Position.absolute,
      alignSelf: Alignment.center,
      bottom: isiOS ? Spacing.xxxLarge4 : Spacing.xLarge4,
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
    },
    iconWrapper: {
      marginLeft: Spacing.small2,
    },
  });
