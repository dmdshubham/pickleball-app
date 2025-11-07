import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import {
  Alignment,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Percentages,
  Spacing,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import { rh } from '@utils/commonUtils';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeAreaStyles: {
      backgroundColor: theme.colors.background,
    },
    parentViewStyle: {
      flex: Flex.flex1,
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
    },
    btnLogin: {
      marginTop: Spacing.medium4,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    spacing16: {
      marginRight: Spacing.medium4,
    },
  });
