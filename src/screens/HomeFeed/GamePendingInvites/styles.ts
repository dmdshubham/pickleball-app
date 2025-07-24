import { Flex, Fonts, FontSizes, Spacing } from "@constants/common";
import { StyleSheet } from "react-native";
import { DarkTheme, LightTheme } from "@styles/theme/theme";

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeAreaStyle: {
      backgroundColor: theme.colors.homeBackground,
      flexGrow: Flex.flex1,
    },
    container: {
      flex: Spacing.xSmall1,
      paddingHorizontal: Spacing.medium4,
      paddingBottom: Spacing.small4,
      backgroundColor: theme.colors.homeBackground,
    },
    flatListContent: {
      paddingHorizontal: Spacing.medium4,
      gap: Spacing.medium2,
      marginBottom: Spacing.medium4,
    },
    headerStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      color: theme.colors.primary,
      lineHeight: Spacing.large3,
      marginVertical: Spacing.medium4,
    },
  });