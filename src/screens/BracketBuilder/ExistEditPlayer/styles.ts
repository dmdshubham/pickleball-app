import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  CountInt,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Position,
  Spacing,
  windowWidth,
  zIndex,
} from '@constants/common';
import { isiOS } from '@constants/platform';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeAreaStyles: {
      backgroundColor: theme.colors.background,
    },
    parentContainerStyle: {
      flex: Flex.flex1,
      backgroundColor: theme.colors.background,
      paddingHorizontal: Spacing.medium4,
    },
    eventNametext: {
      marginTop: Spacing.medium4,
    },
    bottomButtonsWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingHorizontal: Spacing.large3,
      paddingTop: Spacing.large3,
      paddingBottom: Spacing.medium1,
      backgroundColor: theme.colors.background,
    },
    buttonText: {
      color: theme.colors.buttonText,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
    },
    buttonDisableText: {
      color: theme.colors.dimGray,
    },
    marginBottomSmall: {
      marginBottom: Spacing.small5,
    },
    inputContainerStyle: {
      marginTop: Spacing.medium1,
    },
    sectionBlockTitleText: {
      color: theme.colors.text,
      fontWeight: FontWeight.medium,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
    },
    skillContainer: {
      marginTop: Spacing.medium2,
      flexWrap: FlexDirection.wrap,
      marginRight: windowWidth / CountInt.count4,
    },
    headerTitleStyle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      color: theme.colors.text,
      lineHeight: Height.height24,
    },
    dropDownStyle: {
      height: Spacing.xxxLarge4,
      borderBottomColor: theme.dark ? Color.dimGray : Color.textLight,
      borderBottomWidth: BorderWidth.small1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderShadow,
      paddingHorizontal: Spacing.medium2,
      borderRadius: BorderRadius.medium2,
    },
    placeholderStyle: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansRegular,
    },
    separatorView: {
      height: Height.height1,
      backgroundColor: theme.colors.scheduleSeparator,
    },
    loadingIndicatorStyle: {
      top: Spacing.xxSmall,
      left: Spacing.xxSmall,
      right: Spacing.xxSmall,
      bottom: Spacing.xxSmall,
      position: Position.absolute,
      backgroundColor: theme.colors.popupBgColor,
      zIndex: zIndex.zIndex1,
    },
    gameDetailsContainer: {
      backgroundColor: theme.colors.textBackground,
      borderRadius: BorderRadius.medium2,
      paddingHorizontal: Spacing.medium4,
      paddingVertical: Spacing.medium2,
      marginTop: Spacing.medium4,
    },
  });
