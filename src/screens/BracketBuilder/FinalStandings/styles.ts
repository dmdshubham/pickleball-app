import { Flex, Fonts, FontSizes, Spacing } from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createFinalStandingsStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    leaderBoardContainer: {
      flex: Flex.flex1,
    },
    leaderBoardView: {
      paddingBottom: Spacing.spacing200,
    },
    leaderBoardItem: {
      flex: Flex.flex1,
      marginVertical: Spacing.medium4,
      paddingHorizontal: Spacing.medium4,
    },
    emptyView: { marginTop: Spacing.large3, marginHorizontal: Spacing.medium4 },
    whatWouldYouTextStyle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Spacing.large3,
    },
    completeAndPlayOffBtn: {
      marginBottom: Spacing.xxSmall,
    },
    columnDesTextInfo: {
      marginTop: Spacing.medium4,
    },
    buttonMargins: {
      marginTop: Spacing.medium4,
    },
    indicatorBgColor: {
      backgroundColor: theme.colors.background,
    },
  });
