import {
  Alignment,
  BorderRadius,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createConnectPartnerStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    container: {
      flex: Flex.flex1,
      backgroundColor: theme.colors.background,
    },
    headerStyle: {
      paddingHorizontal: Spacing.medium4,
    },
    backTitleStyle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
    },
    playerContainerStyle: {
      marginBottom: Spacing.medium1,
    },
    playerList: {
      gap: Spacing.medium4,
      marginTop: Spacing.large3,
      paddingBottom: Spacing.xxxLarge4,
    },
    connectPlayerText: {
      marginBottom: Spacing.medium2,
      marginTop: Spacing.medium4,
    },
    listWrapperContainer: {
      paddingHorizontal: Spacing.medium4,
      flex: Flex.flex1,
    },
    sheetHeader: {
      backgroundColor: theme.colors.deviderLine,
      borderTopLeftRadius: BorderRadius.large4,
      borderTopRightRadius: BorderRadius.large4,
      paddingLeft: Spacing.large3,
      paddingRight: Spacing.medium2,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      height: Height.height64,
    },
    modalPlayerListStyle: {
      gap: Spacing.medium4,
      paddingBottom: Spacing.xxxLarge4,
      marginTop: Spacing.large3,
      paddingHorizontal: Spacing.medium4,
    },
    modalHeaderText: {
      width: Percentages.percent80,
    },
    itemSeparatorStyle: {
      height: Spacing.xSmall1,
      width: Percentages.percent85,
      backgroundColor: Color.textLight,
      alignSelf: Alignment.flex_end,
    },
    contentTextStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      lineHeight: Spacing.large3,
      marginBottom: Spacing.small2,
    },
    alertBoxContainer: {
      width: Percentages.percent90,
      borderRadius: BorderRadius.medium2,
    },
    centeredView: {
      height: Percentages.hundred,
      justifyContent: Alignment.flex_end,
    },
    modalView: {
      backgroundColor: theme.colors.background,
      height: Percentages.percent92,
      borderTopLeftRadius: BorderRadius.large4,
      borderTopRightRadius: BorderRadius.large4,
    },
    blurViewStyle: {
      position: Position.absolute,
      top: Spacing.xxSmall,
      left: Spacing.xxSmall,
      bottom: Spacing.xxSmall,
      right: Spacing.xxSmall,
      backgroundColor: Color.blurBackground,
    },
  });
