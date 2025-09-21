import {
  Alignment,
  BorderWidth,
  Color,
  CountInt,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Spacing,
  Width,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeArea: {
      backgroundColor: theme.colors.background,
    },
    container: {
      backgroundColor: theme.colors.buttonText,
      flex: Flex.flex1,
      marginBottom: Spacing.xxxLarge4,
    },
    headerStyle: {
      backgroundColor: theme.colors.background,
    },
    switchHeaderTab: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_around,
      height: Dimension.medium4,
    },
    switchButtonTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
    },
    switchButtonStyle: {
      paddingVertical: Spacing.small4,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    notificationTileContainer: {
      flexDirection: FlexDirection.row,
      paddingHorizontal: Spacing.medium4,
      paddingVertical: Spacing.medium2,
    },
    userImageStyle: {
      height: Dimension.medium3,
      width: Dimension.medium3,
      borderRadius: Dimension.medium3 / CountInt.count2,
      overflow: Overflow.HIDDEN,
      marginRight: Spacing.medium2,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: Color.lightGrey2,
    },
    imageStyle: {
      height: Percentages.hundred,
      width: Percentages.hundred,
    },
    itemSeparator: {
      height: Height.height1,
      backgroundColor: Color.aquaMarine1,
      width: Percentages.hundred,
    },
    notificationDateTextStyle: {
      textAlign: Alignment.right,
      marginTop: Spacing.small3,
    },
    NotificationTextWrapper: {
      flex: Flex.flex1,
    },
    notificationTitleTextStyle: {
      width: Percentages.percent90,
    },
    backgroundColor: {
      backgroundColor: theme?.dark
        ? Color.notificationUnreadBg
        : Color.lavenderBlush,
    },
    sectionHeaderStyle: {
      backgroundColor: theme?.dark ? Color.borderColor : Color.textLight,
      paddingHorizontal: Spacing.medium1,
      height: Dimension.medium4,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      flexDirection: FlexDirection.row,
    },
    tabContainerStyle: {
      paddingBottom: Spacing.xxSmall,
      height: Dimension.medium4,
      justifyContent: Alignment.center,
    },
    buttonRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.small4,
    },
    inviteButtonTextStyle: {
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large2,
    },
    inviteButtonStyle: {
      height: rw(Dimension.xSmall2),
      width: rw(Dimension.xxxLarge2),
    },
    inviteContinueButtonStyle: {
      height: rw(Dimension.xSmall2),
      width: rw(Dimension.xxxLarge2),
      marginRight: Spacing.small4,
    },
    swipeLeftButton: {
      width: Width.width87,
      height: Percentages.hundred,
      backgroundColor: Color.lightGreen,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      overflow: 'hidden',
    },
    swipeRightButton: {
      width: Width.width87,
      height: Percentages.hundred,
      backgroundColor: Color.lightRed,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
  });

export const createNotificationSettingStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    safeArea: {
      backgroundColor: theme.colors.background,
    },
    container: {
      backgroundColor: theme.colors.background,
      flex: Flex.flex1,
      paddingHorizontal: Spacing.medium4,
    },
    headerStyle: {
      backgroundColor: theme.colors.background,
    },
    titleStyle: {
      marginTop: Spacing.large3,
      marginBottom: Spacing.medium4,
      color: theme.colors.title,
    },
    notificationToggleContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingVertical: rw(Spacing.medium4),
      borderBottomColor: Color.aquaMarine1,
      borderBottomWidth: BorderWidth.small1,
    },
    notificationTitleWrapper: {
      flex: Flex.flex1,
    },
    notificationToggleWrapper: {
      flex: Flex.flexPoint2,
      alignItems: Alignment.flex_end,
    },
  });
