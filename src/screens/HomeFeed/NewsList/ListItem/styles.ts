import { StyleSheet } from 'react-native';
import {
  Spacing,
  FontWeight,
  BorderRadius,
  FlexDirection,
  Alignment,
  Fonts,
  FontSizes,
  Height,
  windowWidth,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    listMainView: {
      borderRadius: BorderRadius.medium4,
      flexDirection: FlexDirection.row,
      marginHorizontal: Spacing.medium4,
      backgroundColor: theme.colors.searchInputBackground,
    },
    largMainView: {
      borderRadius: BorderRadius.medium4,
      marginHorizontal: Spacing.medium4,
      backgroundColor: theme.colors.searchInputBackground,
    },
    listImgView: {
      backgroundColor: theme.colors.searchInputBackground,
      width: Height.height100,
      height: Height.height120,
      borderTopLeftRadius: BorderRadius.medium4,
      borderBottomLeftRadius: BorderRadius.medium4,
    },
    largeImgView: {
      backgroundColor: theme.colors.searchInputBackground,
      width: windowWidth - Spacing.xxxLarge3,
      height: Height.height150,
      borderTopLeftRadius: BorderRadius.medium4,
      borderTopRightRadius: BorderRadius.medium4,
    },
    listTextView: {
      backgroundColor: theme.colors.background,
      flex: Spacing.xSmall1,
      paddingHorizontal: Spacing.medium2,
      paddingVertical: Spacing.medium1,
      fontWeight: FontWeight.medium,
    },
    largeTextView: {
      borderBottomLeftRadius: BorderRadius.medium4,
      borderBottomRightRadius: BorderRadius.medium4,
    },
    smallTextView: {
      borderTopRightRadius: BorderRadius.medium4,
      borderBottomRightRadius: BorderRadius.medium4,
    },
    newsTitle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Height.height24,
      color: theme.colors.text,
      marginBottom: Spacing.small2,
    },
    newsDesc: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Height.height20,
      color: theme.colors.chineseText,
    },
    dateTimeContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.medium1,
    },
    dateTime: {
      marginLeft: Spacing.small2,
    },
    statusText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Height.height20,
      color: theme.colors.chineseText,
    },
    timeIcon: {
      color: theme.colors.chineseText,
    },
  });
