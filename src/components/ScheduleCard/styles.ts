import {
  Alignment,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
  Width,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.colors.safeAreaViewBackground,
      padding: Spacing.medium4,
      height: Height.height132,
    },
    rowBetween: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.flex_start,
    },
    leftColumn: {
      alignItems: Alignment.flex_start,
      width: Width.width70,
    },
    middleColumn: {
      flex: Flex.flex1,
      paddingLeft: Spacing.medium1,
    },
    rightIcon: {
      alignItems: Alignment.flex_end,
    },
    day: {
      color: theme.colors.text,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      textAlign: Alignment.center,
      width: Width.width60,
    },
    date: {
      color: theme.colors.text,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Height.height24,
      alignSelf: Alignment.center,
      textAlign: Alignment.center,
      width: Width.width60,
    },
    gameName: {
      color: theme.colors.scheduleTitle,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
    },
    location: {
      color: theme.colors.text,
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontMedium1,
      marginTop: Spacing.small1,
    },
    detailsRow: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.flex_end,
      marginTop: Spacing.medium4,
    },
    timeColumn: {
      alignItems: Alignment.center,
      paddingRight: Spacing.medium1,
    },
    organizerColumn: {
      flex: Flex.flex1,
    },
    time: {
      color: theme.colors.text,
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Height.height20,
      textAlign: Alignment.center,
      alignSelf: Alignment.center,
    },
    organizer: {
      color: theme.colors.text,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
    },
    label: {
      color: theme.colors.text,
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontMedium1,
    },
    status: {
      color: theme.colors.primary,
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontMedium1,
    },
    rightAuto: {
      marginRight: Height.height10,
    },
    lockIconView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
  });
