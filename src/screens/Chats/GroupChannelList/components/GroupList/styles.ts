import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Spacing,
  Thickness,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    channelContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium4,
      paddingVertical: Spacing.medium2,
    },
    channelAvatar: {
      width: Height.height56,
      height: Height.height56,
      borderRadius: Spacing.spacing90,
      borderWidth: Thickness.small1,
      borderColor: theme.colors.primary,
    },
    channelInfo: {
      flex: Spacing.xSmall1,
      marginLeft: Spacing.medium4,
    },
    channelName: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
    },
    channelLastMessage: {
      fontSize: FontSizes.fontSmall4,
      color: theme.colors.userProfileLocationTxt,
      fontFamily: Fonts.interRegular,
      paddingTop: Spacing.small3,
      width: Percentages.percent88,
    },
    unreadBadge: {
      backgroundColor: theme.colors.primary,
      borderRadius: Spacing.spacing90,
      height: Dimension.xxSmall3,
      width: Dimension.xxSmall3,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
    unreadText: {
      color: theme.colors.textInActive,
      fontSize: FontSizes.fontSmall2,
      fontFamily: Fonts.workSansMedium,
    },
    borderStyle: {
      height: Spacing.xSmall1,
      backgroundColor: theme.colors.cardLocationBg,
      width: Percentages.hundred,
      marginLeft: Percentages.percent20,
    },
    timeText: {
      fontSize: FontSizes.fontSmall2,
      color: theme.colors.userProfileLocationTxt,
      fontFamily: Fonts.sfProRegular,
    },
    spaceBetweenView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
    },
    membersText: {
      fontSize: FontSizes.fontSmall4,
      color: theme.colors.userProfileLocationTxt,
      fontFamily: Fonts.interRegular,
      marginTop: Spacing.small1,
    },
    organizerText: {
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.interRegular,
      marginTop: Spacing.small1,
    },
  });
