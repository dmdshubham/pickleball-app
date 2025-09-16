import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { rw } from '@utils/commonUtils';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      flex: Spacing.xSmall1,
    },
    semiContainer: {
      paddingHorizontal: Spacing.large3,
      flex: Flex.flex1,
    },
    userprofileView: {
      marginTop: Spacing.small2,
      width: Spacing.xxxxLarge2,
    },
    profileImageView: {
      height: Height.height64,
      width: Height.height64,
      borderRadius: BorderRadius.large6,
      borderWidth: BorderWidth.extraSmall1,
    },
    statusIcon: {
      position: Position.absolute,
      bottom: Spacing.small3,
      right: -Spacing.small3,
    },
    iconPosition: {
      top: Spacing.xxSmall,
      right: Spacing.small1,
    },
    statusViewContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      borderRadius: BorderRadius.medium4,
      height: Height.height33,
      paddingHorizontal: Spacing.small4,
      marginTop: Spacing.small2,
      backgroundColor: Color.gray,
    },
    userStatus: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontSmall4,
      marginHorizontal: Spacing.small2,
    },
    userNameFont: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      width: Percentages.percent90,
    },
    userCountFont: {
      fontFamily: Fonts.workSansRegular,
      fontSize: FontSizes.fontMedium1,
    },
    addressContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.small2,
    },
    userLocation: {
      fontFamily: Fonts.sfProRegular,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.userProfileLocationTxt,
      marginTop: Spacing.small2,
    },
    actionButtons: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      marginTop: Spacing.small4,
    },
    followButton: {
      flex: Spacing.xSmall1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.primary,
      borderRadius: BorderRadius.large2,
      marginHorizontal: Spacing.small3,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      paddingVertical: Spacing.small3,
    },
    unFollowButton: {
      flex: Spacing.xSmall1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.primary,
      borderRadius: BorderRadius.large2,
      marginHorizontal: Spacing.small3,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      backgroundColor: theme.colors.primary,
      paddingVertical: Spacing.small3,
    },
    unFollowButtonText: {
      fontFamily: Fonts.workSansMedium,
      color: theme.colors.textInActive,
      fontSize: FontSizes.fontMedium1,
    },
    buttonText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
    },
    moreButton: {
      height: Spacing.xxLarge1,
      width: Spacing.xxLarge1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.primary,
      borderRadius: BorderRadius.large50,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      marginHorizontal: Spacing.small3,
    },
    tabs: {
      flexDirection: FlexDirection.row,
      paddingHorizontal: Spacing.large2,
      marginTop: Spacing.large3,
    },
    activeTabText: {
      fontFamily: Fonts.workSansMedium,
      color: Color.white,
      fontSize: FontSizes.fontLarge2,
    },
    inActiveTabText: {
      fontFamily: Fonts.workSansMedium,
      color: Color.aquaMarine1,
      fontSize: FontSizes.fontLarge2,
    },
    activeTab: {
      flex: Spacing.xSmall1,
      padding: Spacing.medium1,
      alignItems: Alignment.center,
      borderBottomWidth: BorderWidth.extraSmall3,
      borderBottomColor: Color.aquaMarine1,
    },
    inActiveTab: {
      flex: Spacing.xSmall1,
      padding: Spacing.medium1,
      alignItems: Alignment.center,
    },
    listContainer: {
      marginTop: Spacing.large3,
      gap: Spacing.large3,
      paddingHorizontal: Spacing.large3,
    },
    myQrCodeText: {
      alignSelf: Alignment.center,
      marginTop: Percentages.percent20,
    },
    scanIconStyle: {
      marginRight: rw(Spacing.medium1),
    },
    joinedGameNameText: {
      marginVertical: rw(Spacing.medium4),
    },
    adViewContainer: {
      backgroundColor: Color.chineseBlack,
      marginHorizontal: Spacing.xxSmall,
      marginTop: Spacing.small4,
    },
    adTitle: {
      color: Color.white,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontSmall2,
      lineHeight: Height.height16,
    },
    topRow: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    topOptionsView: {
      flex: Flex.flexPoint5,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: Color.dimGray,
    },
    topOptionLabelStyle: { flex: Flex.flex0 },
    connectDuprText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: Color.white,
    },
    marginLeft: {
      marginLeft: Spacing.small4,
    },
    duprHeraderRow: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.small4,
    },
    marginBottom: {
      marginBottom: Spacing.xLarge4,
    },
    requestText: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall4,
      color: theme.colors.userProfileLocationTxt,
      marginTop: Spacing.medium4,
      marginBottom: Spacing.small4,
    },
    btnStyle: {
      height: Spacing.xxLarge1,
      width: Percentages.percent48,
    },
    textStyle: {
      fontSize: Spacing.medium4,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
    },
    contentStyle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Height.height24,
    },
    friendsCount: {
      flexDirection: FlexDirection.row,
      marginVertical: Spacing.small3,
      alignItems: Alignment.center,
    },
    heading: {
      marginTop: Spacing.medium4,
      marginBottom: Spacing.large1,
      textTransform: 'capitalize',
    },
  });
