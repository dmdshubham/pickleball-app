import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  ResizeMode,
  Spacing,
  windowHeight,
  windowWidth,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: Flex.flex1,
      backgroundColor: theme.colors.background,
    },
    innerView: {
      backgroundColor: theme.colors.safeAreaViewBackground,
    },
    listItemStyle: {
      width: windowWidth - Spacing.xLarge3,
    },
    imageViewStyle: {
      paddingVertical: Spacing.xxSmall,
    },
    itemBannerStyle: {
      resizeMode: ResizeMode.cover,
    },
    loaderContainer: {
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      backgroundColor: theme.colors.popupBgColor,
      height: windowHeight - Spacing.spacing200,
    },
    loaderStyle: {
      backgroundColor: Color.transparent,
    },
    headerTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.textActive,
    },
    headerContainer: {
      backgroundColor: theme.colors.background,
    },
    headerRightView: {
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      height: Height.height32,
      width: Height.height32,
      borderRadius: BorderRadius.medium4,
      backgroundColor: theme.colors.primary,
    },
    searchContainer: {
      padding: Spacing.medium4,
      paddingBottom: Spacing.xxSmall,
      backgroundColor: theme.colors.safeAreaViewBackground,
      paddingTop: Spacing.large4,
    },
    searchBox: {
      height: Height.height48,
    },
    searchTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
      marginLeft: Spacing.large2,
    },
    flatListContentContainer: {
      paddingBottom: Spacing.xLarge3,
    },
    moreOptions: {
      width: Spacing.xLarge3,
      height: Spacing.xLarge3,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    chatOption: {
      width: Spacing.xLarge3,
      height: Spacing.xLarge3,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      marginRight: Spacing.small5,
      marginTop: Spacing.small5,
    },
    topRightHeader: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
  });
