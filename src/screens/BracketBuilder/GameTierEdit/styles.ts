import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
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
      marginTop: Spacing.large3,
      marginBottom: isiOS ? Spacing.xxSmall : Spacing.large3,
    },
    buttonText: {
      color: theme.colors.buttonText,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
    },
    automationContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      gap: Spacing.medium2,
      marginTop: Spacing.medium3,
      marginLeft: Spacing.medium3,
    },
    flex1: {
      flex: Flex.flex1,
    },
    marginBottomMedium1: {
      marginBottom: Spacing.medium1,
    },
    boxDropdown: {
      height: Height.height48,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderShadow,
      borderBottomColor: theme.colors.borderShadow,
      borderRadius: BorderRadius.small4,
      paddingHorizontal: Spacing.medium2,
      justifyContent: Alignment.center,
      flex: Flex.flex1,
    },
    placeholderStyle: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
    },
    marginLeftMedium1: {
      marginLeft: Spacing.medium1,
    },
    gameInfoView: {
      borderRadius: BorderRadius.medium2,
      backgroundColor: Color.purpleLight,
      padding: Spacing.medium1,
      flexDirection: FlexDirection.row,
      marginVertical: Spacing.medium3,
    },
    infoText: {
      color: Color.blue,
      marginLeft: Spacing.medium1,
      lineHeight: Spacing.large2,
      flex: Flex.flex1,
    },
    marginBottomSmall: {
      marginBottom: Spacing.small5,
    },
  });
