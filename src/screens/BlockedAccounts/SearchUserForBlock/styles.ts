import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  FontSizes,
  Alignment,
  Fonts,
  Height,
  Flex,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      flex: Spacing.xSmall1,
    },
    subContainer: {
      backgroundColor: theme.colors.background,
      flex: Spacing.xSmall1,
    },
    skipButton: {
      height: Spacing.large3,
      width: Spacing.xxxxLarge1,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      alignSelf: Alignment.flex_end,
      marginBottom: Spacing.large3,
      marginTop: Spacing.small3,
    },
    searchContainer: {
      padding: Spacing.large2,
      paddingBottom: Spacing.xxSmall,
    },
    searchBox: {
      height: Height.height48,
    },
    searchTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: Color.white,
      marginLeft: Spacing.large2,
    },
    sepreterView: {
      height: Spacing.xSmall1,
      backgroundColor: theme.colors.deviderLine,
      marginLeft: Spacing.xxxxLarge2,
    },
    headerTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
    },
    headerStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      color: theme.colors.text,
      lineHeight: Spacing.large3,
      marginTop: Spacing.medium4,
      marginLeft: Spacing.medium4,
    },
    headerContainer: {
      backgroundColor: theme.colors.background,
    },
    innerContainer: {
      backgroundColor: theme.colors.background,
      flex: Flex.flex1,
    },
    listContainer: {
      paddingHorizontal: Spacing.medium4,
    },
    listItemContainer: {
      marginVertical: Spacing.medium1,
      alignItems: Alignment.flex_start,
    },
    noUserFound: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: Color.white,
      alignSelf: Alignment.center,
    },
    alertText: {
      color: theme.colors.text,
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Spacing.large3,
    },
  });
