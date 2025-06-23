import {
  Alignment,
  Color,
  FlexDirection,
  Spacing,
  BorderRadius,
  Dimension,
  BorderWidth,
  windowWidth,
  Position,
  FontWeight,
  Opacity,
  Flex,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flexDirection: FlexDirection.row,
      backgroundColor: theme.colors.background,
      alignItems: Alignment.center,
      paddingLeft: Spacing.medium4,
      paddingRight: Spacing.medium4,
      paddingVertical: Spacing.medium1,
      opacity: Opacity.opacity9,
    },
    availabilityTxt: {
      color: Color.black,
    },
    leftIconImg: {
      height: Spacing.large2,
      width: Spacing.large2,
      backgroundColor: Color.arcticLime,
      borderRadius: BorderRadius.large1,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      position: Position.absolute,
      left: Spacing.xxLarge3,
      top: Spacing.spacing7,
    },
    centerView: {
      marginLeft: Spacing.small4,
      flex: Dimension.xxxxSmall2,
    },
    availabilityView: {
      paddingVertical: Spacing.small2,
      width: windowWidth / 3.2,
      backgroundColor: Color.arcticLime,
      borderRadius: BorderRadius.small2,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_around,
      marginTop: Spacing.small2,
    },
    bellIconView: {
      height: Spacing.xxLarge1,
      width: Spacing.xxLarge1,
      backgroundColor: Color.black,
      borderRadius: BorderRadius.large1,
      marginRight: Spacing.medium1,
      borderWidth: BorderWidth.small1,
      borderColor: Color.arcticLime,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
    userImgView: {
      height: Spacing.xxLarge3,
      width: Spacing.xxLarge3,
      backgroundColor: Color.lightGrey,
      borderRadius: BorderRadius.large2,
      borderWidth: BorderWidth.borderWidth2,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    topBarIcons: {
      paddingHorizontal: Spacing.small4,
      paddingVertical: Spacing.small2,
    },
    horizontalLine: {
      backgroundColor: theme.colors.deviderLine,
      height: Dimension.xxxxSmall2,
    },
    userImageUrl: {
      height: Spacing.xxLarge1,
      width: Spacing.xxLarge1,
      borderRadius: Spacing.xxLarge1 / 2,
    },
    marginLeft16: { marginLeft: Spacing.medium4 },
    directionRow: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    extraStyle: {
      marginRight: Spacing.small4,
    },
    subContainer: { flexDirection: FlexDirection.row, flex: Flex.flex1 },
  });
