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
import { isiOS } from '@constants/platform';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof DarkTheme | typeof LightTheme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      flex: Spacing.xSmall1,
    },
    subContainer: {
      backgroundColor: theme.colors.safeAreaViewBackground,
      flex: Spacing.xSmall1,
    },
    headerTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.textActive,
    },
    semiContainer: {
      paddingHorizontal: Spacing.large3,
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
      borderColor: Color.arcticLime,
      borderRadius: BorderRadius.large2,
      marginHorizontal: Spacing.small3,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      paddingVertical: Spacing.small5,
    },
    unFollowButton: {
      flex: Spacing.xSmall1,
      borderWidth: BorderWidth.small1,
      borderColor: Color.arcticLime,
      borderRadius: BorderRadius.large2,
      marginHorizontal: Spacing.small3,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      backgroundColor: Color.arcticLime,
      paddingVertical: Spacing.small5,
    },
    unFollowButtonText: {
      fontFamily: Fonts.workSansMedium,
      color: Color.black,
      fontSize: FontSizes.fontMedium1,
    },
    buttonText: {
      fontFamily: Fonts.workSansMedium,
      color: Color.white,
      fontSize: FontSizes.fontMedium1,
    },
    moreButton: {
      height: Spacing.xxLarge1,
      width: Spacing.xxLarge1,
      borderWidth: BorderWidth.small1,
      borderColor: Color.arcticLime,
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
    headerContainer: {
      backgroundColor: theme.colors.background,
    },
    adViewContainer: {
      marginHorizontal: Spacing.xxSmall,
      marginTop: Spacing.small4,
    },
    adTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: isiOS ? FontSizes.fontSmall4 : FontSizes.fontSmall2,
      lineHeight: Height.height16,
    },
    topRow: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    topOptionsView: {
      flex: Flex.flexPoint5,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: theme.colors.locationBorderColor,
    },
    topOptionLabelStyle: { flex: Flex.flex0 },
    connectDuprText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.textActive,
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
    versionContainer: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      paddingVertical: Spacing.medium1,
    },
    versionText: {
      color: Color.white,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Spacing.large3,
      fontFamily: Fonts.workSansMedium,
    },
    mainView: {
      backgroundColor: Color.jetBlack,
      paddingBottom: Spacing.xxxLarge4,
    },
    joinToDescriptionStyle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontLarge2,
      lineHeight: Height.height32,
      color: theme.colors.text,
      textAlign: Alignment.center,
    },
    mainProfileRow: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      marginVertical: Spacing.medium1,
    },
    profileNameColumn: {
      flexDirection: FlexDirection.column,
      width: Percentages.percent60,
    },
    statusAgeColumn: {
      flexDirection: FlexDirection.column,
      alignItems: Alignment.flex_end,
      width: Percentages.percent45,
    },
  });
