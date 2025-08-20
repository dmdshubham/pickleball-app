import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import {
  Alignment,
  BorderWidth,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import { rh } from '@utils/commonUtils';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeAreaStyles: {
      backgroundColor: theme.colors.background,
    },
    conatiner: {
      flex: Flex.flex1,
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
    marginBottomSmall: {
      marginBottom: Spacing.small5,
    },
    inputContainerStyle: {
      marginTop: Spacing.medium1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderShadow,
      padding: Spacing.medium2,
      borderRadius: Spacing.medium2,
      paddingBottom: Spacing.xxSmall,
    },
    sectionBlockTitleText: {
      color: theme.colors.text,
      fontWeight: FontWeight.normal,
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.interRegular,
      lineHeight: Spacing.medium4,
      marginBottom: Spacing.medium2,
    },
    skillContainer: {
      marginTop: Spacing.medium2,
    },
    headerTitleStyle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      color: theme.colors.text,
      lineHeight: Height.height24,
    },
    continueButtonWrapper: {
      width: Percentages.percent90,
      alignSelf: Alignment.center,
      justifyContent: Alignment.center,
    },
    continueButton: {
      height: rh(Spacing.large2),
      marginBottom: rh(Spacing.small4),
    },
    buttonContainer: {
      backgroundColor: theme.colors.background,
      position: Position.relative,
      justifyContent: Alignment.space_between,
      padding: Spacing.medium4,
      alignSelf: Alignment.stretch,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    cancelButtonContainer: {
      backgroundColor: theme.colors.background,
      width: Percentages.percent48,
    },
    acceptButtonContainer: {
      backgroundColor: theme.colors.primary,
      width: Percentages.percent48,
    },
    cancelText: { color: theme.colors.background },
    acceptText: { color: theme.colors.text },
    subContentStyle: {
      fontFamily: Fonts.workSansRegular,
      fontSize: FontSizes.fontSmall4,
      color: theme.colors.text,
      lineHeight: Spacing.medium4,
      marginTop: Spacing.small2,
    },
  });
