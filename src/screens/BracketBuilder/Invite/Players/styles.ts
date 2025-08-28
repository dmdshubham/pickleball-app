import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Spacing,
  Thickness,
} from '@constants/common';
import { rh, rw } from '@utils/commonUtils';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeAreaContainer: {
      paddingTop: Spacing.xxSmall,
    },
    headerTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium3,
      marginLeft: Spacing.large2,
    },
    borderStyle: {
      height: Spacing.xSmall1,
      width: Percentages.hundred,
      marginLeft: Percentages.percent18,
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
      marginLeft: Spacing.medium3,
      borderWidth: Thickness.small2,
    },
    userInfoContainer: {
      flex: Spacing.xSmall1,
    },
    username: {
      fontSize: FontSizes.fontMedium5,
      fontFamily: Fonts.workSansMedium,
    },
    cityDetail: {
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.workSansMedium,
    },
    searchName: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
    },
    role: {
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.sfProRegular,
    },
    moreOptionsButton: {
      padding: Spacing.small4,
    },
    bottomShareContainer: {
      marginHorizontal: rw(Spacing.large3),
      alignSelf: Alignment.center,
      borderRadius: BorderRadius.medium4,
      paddingVertical: rw(Spacing.large3),
      paddingHorizontal: rw(Spacing.large2),
    },
    scanQRButton: {
      marginTop: rh(Spacing.medium1),
    },
    sendInviteButton: {
      marginTop: rh(Spacing.medium1),
      marginHorizontal: Spacing.large2,
    },
    buttonTitle: {
      marginLeft: rw(Spacing.small3),
    },
    searchContainer: {
      paddingHorizontal: Spacing.medium4,
      borderRadius: Spacing.medium2,
      marginHorizontal: Spacing.medium3,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      height: Spacing.xxxLarge3,
      alignItems: Alignment.center,
      marginTop: Spacing.small3,
      marginBottom: Spacing.medium1,
    },
    paddingBottom10: {
      marginHorizontal: Spacing.medium1,
    },
    qrButtonRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
    },
    joinedGameNameText: {
      marginVertical: rw(Spacing.medium4),
    },
    friendsContainer: {
      marginHorizontal: Spacing.large2,
      marginBottom: Spacing.medium3,
      flex: Dimension.xxxxSmall2,
      flexDirection: FlexDirection.column,
      justifyContent: Alignment.space_between,
    },
    inputContainer: {
      width: Percentages.percent80,
      justifyContent: Alignment.center,
      height: Height.height30,
    },
    listEmptyContainer: {
      justifyContent: Alignment.center,
      alignContent: Alignment.center,
      padding: rw(Spacing.medium4),
      borderRadius: BorderRadius.medium4,
    },
    alignSelfCenter: {
      alignSelf: Alignment.center,
    },
    manualInvite: {
      marginTop: Spacing.medium4,
    },
    centerText: {
      margin: 'auto',
      textAlign: Alignment.center,
    },
    enableBtnContainer: {
      paddingHorizontal: rw(Spacing.medium4),
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.center,
      width: Percentages.hundred,
      alignItems: Alignment.center,
    },
    textColor: {
      color: theme.colors.background,
    },
    continueButtonWrapper: {
      width: Percentages.percent90,
      alignSelf: Alignment.center,
      justifyContent: Alignment.center,
    },
    continueButton: {
      height: rh(Spacing.large2),
      marginBottom: rh(Spacing.medium3),
    },
  });
