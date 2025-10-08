import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Percentages,
  Spacing,
  Thickness,
} from '@constants/common';
import { StyleSheet } from 'react-native';

import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    headerContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingHorizontal: Spacing.medium4,
      height: Height.height56,
      borderBottomWidth: Thickness.small1,
      borderBottomColor: theme.colors.borderLine,
    },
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
    headingContainer: {
      paddingHorizontal: Spacing.medium4,
      paddingVertical: Spacing.medium4,
    },
    rowWiseContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
    },
    addPlayerText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.scheduleTitle,
      lineHeight: Height.height24,
    },
    headerTitle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      color: theme.colors.text,
      lineHeight: Height.height24,
    },
    tabWrapper: {
      paddingVertical: Dimension.xxSmall2,
      marginTop: Spacing.small4,
    },
    topTabBottomBar: {
      borderBottomColor: theme.colors.text,
      borderBottomWidth: Thickness.medium1,
    },
    commonTopTabBottomBar: {
      borderBottomColor: theme.colors.text,
      borderBottomWidth: Thickness.small1,
    },
    topTabButton: {
      paddingBottom: Spacing.medium3,
      alignItems: Alignment.center,
      flex: Dimension.xxxxSmall2,
    },
    scrollContent: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    userItemContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingVertical: Spacing.medium2,
    },
    avatar: {
      width: Spacing.xxLarge3,
      height: Spacing.xxLarge3,
      borderRadius: BorderRadius.large2,
      marginRight: Spacing.medium4,
      borderWidth: Thickness.small2,
      borderColor: theme.colors.text,
    },
    userInfoContainer: {
      flex: Spacing.xSmall1,
    },
    username: {
      fontSize: FontSizes.fontMedium4,
      color: theme.colors.text,
      fontFamily: Fonts.workSansMedium,
    },
    cityDetail: {
      fontSize: FontSizes.fontSmall4,
      color: theme.colors.text,
      fontFamily: Fonts.workSansMedium,
    },
    searchName: {
      fontSize: FontSizes.fontLarge2,
      fontWeight: FontWeight.medium,
      color: theme.colors.dimGray,
      fontFamily: Fonts.workSansMedium,
    },
    searchContainer: {
      height: Dimension.xLarge1,
      flexDirection: FlexDirection.row,
      backgroundColor: theme.colors.searchInputBackground,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium2,
    },
    friendsContainer: {
      marginHorizontal: Spacing.large2,
      marginBottom: Spacing.medium3,
      flex: Dimension.xxxxSmall2,
      flexDirection: FlexDirection.column,
      justifyContent: Alignment.space_between,
    },
    inputContainer: {
      width: Percentages.percent90,
      justifyContent: Alignment.center,
      height: Height.height30,
    },
    headerStyle: {
      backgroundColor: theme.colors.background,
      paddingVertical: Spacing.medium1,
      paddingHorizontal: Spacing.medium4,
    },
    alertText: {
      color: theme.colors.text,
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Spacing.large3,
    },
    skipButton: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.primary,
    },
  });
