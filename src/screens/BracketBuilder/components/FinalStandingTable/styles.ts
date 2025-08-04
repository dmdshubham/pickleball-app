import {
  Alignment,
  BorderWidth,
  Color,
  CountInt,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rh, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createFinalStandingStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    container: {
      height: Percentages.hundred,
    },
    headerRow: {
      flexDirection: FlexDirection.row,
      marginVertical: Spacing.medium2,
    },
    headerText: {
      fontSize: FontSizes.fontSmall2,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.medium4,
      color: theme.colors.primary,
    },
    row: {
      flexDirection: FlexDirection.row,
    },
    cellText: {
      fontSize: FontSizes.fontSmall2,
      color: theme.colors.text,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.medium4,
      textAlign: Alignment.center,
    },
    borderStyle: {
      borderBottomWidth: BorderWidth.extraSmall2,
      borderRightWidth: BorderWidth.extraSmall2,
      borderColor: Color.textLight,
    },
    playerNameWrapper: {
      maxWidth: Dimension.dimension164,
      height: Spacing.xxxxLarge2,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    cellWrapper: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      minWidth: rw(Dimension.xSmall3),
    },
    numberCountText: {
      marginRight: Spacing.medium2,
    },
    profileStyle: {
      height: Dimension.xSmall3,
      width: Dimension.xSmall3,
      borderRadius: Dimension.xSmall3 / CountInt.count2,
      borderWidth: BorderWidth.small1,
      borderColor: Color.white,
      marginRight: Spacing.small4,
    },
    horizontalContainerStyle: {
      flexGrow: Flex.flex1,
    },
    cellPercentWrapper: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      minWidth: rw(Dimension.xSmall3),
    },
    cellPercentPointsWrapper: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      minWidth: rw(Dimension.xSmall3),
      paddingHorizontal: Spacing.medium2,
      height: Spacing.xxxxLarge2,
    },
    playerDoublesProfileImage: {
      height: Dimension.xSmall1,
      width: Dimension.xSmall1,
      borderRadius: Dimension.xSmall1 / CountInt.count2,
    },
    partnerProfileImageStyle: {
      height: rw(Dimension.xSmall1),
      width: rw(Dimension.xSmall1),
      borderRadius: rw(Dimension.xSmall1) / CountInt.count2,
      borderWidth: BorderWidth.small1,
      borderColor: Color.white,
      marginRight: Spacing.small4,
    },
    playerImageNameContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    partnerImageNameContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      top: -Spacing.small1,
    },
    playerNameTextStyle: {
      width: Percentages.percent70,
    },
    completeButtonStyle: {
      position: Position.absolute,
      bottom: rh(Spacing.spacing70),
      alignSelf: Alignment.center,
    },
    pointsListStyle: {
      flexGrow: Flex.flex1,
    },
    tableRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.flex_end,
    },
    tableNameColumn: {
      width: Dimension.dimension164,
      paddingVertical: Spacing.small5,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    doublesHeight: {
      height: Spacing.spacing88,
    },
  });
