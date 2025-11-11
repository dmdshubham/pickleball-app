import {
  Alignment,
  BorderWidth,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: Flex.flex1,
      backgroundColor: theme.colors.background,
    },
    backButton: { marginBottom: Spacing.medium2 },
    notificationItem: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      borderRadius: Spacing.small4,
      marginBottom: Spacing.medium2,
    },
    notificationText: {
      color: theme.colors.textActive,
      fontSize: Spacing.medium4,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
    },
    userItem: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    avatar: {
      width: Height.height40,
      height: Height.height40,
      borderRadius: Height.height20,
      marginRight: Spacing.medium2,
    },
    borderLine: {
      flex: Flex.flex1,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      paddingVertical: Spacing.medium2,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: theme.colors.borderLine,
    },
    nameContainer: {
      flex: Flex.flex1,
    },
    name: {
      color: theme.colors.textActive,
      fontSize: Spacing.medium4,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
      paddingRight: Spacing.small4,
    },
    details: {
      color: theme.colors.detailsTxt,
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.interRegular,
      lineHeight: Height.height20,
    },
    moreOptions: {
      width: Spacing.xLarge3,
      height: Spacing.xLarge3,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.primary,
      borderRadius: Spacing.medium4,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    headerContainer: {
      backgroundColor: Color.chineseBlack,
    },
    headerTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: Color.white,
    },
    defaultImage: {
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      borderRadius: Dimension.xSmall4 / 2,
      height: Dimension.xSmall4,
      width: Dimension.xSmall4,
      backgroundColor: Color.lightGrey,
    },

    imageWrapper: {
      borderWidth: BorderWidth.extraSmall1,
      borderColor: theme.colors.borderWhite,
      overflow: Overflow.HIDDEN,
      marginRight: Spacing.medium4,
    },
    subContainer: {
      marginHorizontal: Spacing.medium4,
      marginTop: Spacing.large3,
    },
    listView: {
      marginHorizontal: Spacing.medium4,
      marginBottom: Spacing.xxxLarge4,
    },
    flexDirectionRow: { flexDirection: FlexDirection.row },
    marginLeft16: { marginLeft: Spacing.medium4 },
    headerStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      color: theme.colors.text,
      lineHeight: Spacing.large3,
      marginTop: Spacing.medium4,
      marginLeft: Spacing.medium4,
    },
    findFriends: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
      color: theme.colors.scheduleTitle,
      lineHeight: Spacing.large3,
      marginTop: Spacing.medium4,
    },
    findFriendsContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium4,
    },
  });
