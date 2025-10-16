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
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    overlay: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: Color.rgbaBlack,
      justifyContent: Alignment.center,
    },
    blurViewStyle: {
      position: Position.absolute,
      top: Spacing.xxSmall,
      left: Spacing.xxSmall,
      bottom: Spacing.xxSmall,
      right: Spacing.xxSmall,
    },
    removePlayerRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      marginBottom: Spacing.medium4,
    },
    removePlayerTextStyle: {
      marginBottom: Spacing.large3,
      fontSize: FontSizes.fontMedium5,
      fontFamily: Fonts.workSansSemiBold,
    },
    playerNameTextStyle: {
      width: Percentages.hundred,
    },
    buttonRowWrapper: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.flex_end,
    },
    modalContentContainerStyle: {
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.large2,
      padding: rw(Spacing.large3),
      width: Percentages.percent90,
      alignSelf: Alignment.center,
      height: Percentages.percent65,
    },
    titleTextStyle: {
      marginBottom: Spacing.large3,
    },
    PlayerNameWrapperStyle: {
      width: Percentages.percent80,
    },
  });
