import {
  Alignment,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.background,
    },
    chatHeaderWrapper: {
      paddingTop: Spacing.large3,
      paddingHorizontal: Spacing.large3,
    },
    safeAreaContianer: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.background,
    },
    chatTypeView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      backgroundColor: theme.colors.duprRatingBackground,
      paddingVertical: Spacing.medium4,
      paddingHorizontal: Spacing.medium4,
      borderRadius: Spacing.medium4,
      marginVertical: Spacing.small3,
      marginHorizontal: Spacing.large2,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
    },
    rowFlex: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    marginL10: {
      marginLeft: Spacing.medium1,
    },
    headerTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: Color.white,
    },
    headerContainer: {
      backgroundColor: Color.chineseBlack,
    },
    toggleContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingBottom: Spacing.large3,
      paddingHorizontal: Spacing.medium4,
      backgroundColor: theme.colors.safeAreaViewBackground,
    },
    searchContainer: {
      paddingHorizontal: Spacing.medium4,
      paddingBottom: Spacing.xxSmall,
      backgroundColor: theme.colors.safeAreaViewBackground,
    },
    searchBox: {
      height: Height.height48,
    },
    searchTitle: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontMedium1,
      color: Color.white,
      marginLeft: Spacing.large2,
    },
    paddingTop: {
      paddingTop: Spacing.xxSmall,
    },
    backgroundColorJetBlack: {
      backgroundColor: theme.colors.safeAreaViewBackground,
    },
    headingStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      color: theme.colors.primary,
      lineHeight: Spacing.large3,
      marginBottom: Spacing.medium4,
    },
  });
