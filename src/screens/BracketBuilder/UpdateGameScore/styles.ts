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
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createUpdateScoreStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    safeAreaStyles: {
      backgroundColor: theme.colors.background,
    },
    container: {
      flex: Flex.flex1,
      paddingHorizontal: rw(Spacing.medium4),
    },
    buttonRowWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      width: Percentages.hundred,
      justifyContent: Alignment.space_between,
    },
    scoreListContainerStyle: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      paddingVertical: Spacing.small4,
    },
    scoreListStyle: {
      width: Percentages.hundred,
    },
    scoreCardStyle: {
      marginVertical: Spacing.large3,
    },
    completeEntireMatchWrapper: {
      backgroundColor: Color.greyDark,
      borderRadius: BorderRadius.medium4,
      paddingHorizontal: Spacing.medium2,
      paddingVertical: Spacing.medium4,
      alignItems: Alignment.center,
    },
    completeEntireMatchButtonWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      width: Percentages.hundred,
      justifyContent: Alignment.space_between,
      paddingHorizontal: rw(Spacing.medium4),
      marginTop: Spacing.medium4,
    },
    alertContentStyle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Spacing.large3,
    },
    scoreConfirmationTextStyle: {
      textAlign: Alignment.center,
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Spacing.large3,
      marginBottom: Spacing.large3,
    },
    transparentButtonStyle: {
      paddingHorizontal: Spacing.large2,
      paddingVertical: Spacing.small3,
      minHeight: Dimension.xLarge3,
      marginTop: Spacing.small4,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    transparentButtonTitleStyle: {
      textAlign: Alignment.center,
    },
    cancelStyle: {
      color: theme.colors.text,
    },
  });
