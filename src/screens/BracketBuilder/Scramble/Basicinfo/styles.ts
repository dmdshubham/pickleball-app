import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  Alignment,
  Position,
  FontSizes,
  Fonts,
  FlexDirection,
  windowWidth,
  BorderWidth,
  BorderRadius,
  Flex,
  Height,
  Percentages,
} from '@constants/common';
import { rh, rw } from '@utils/commonUtils';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

const HeightWidth = {
  profilePic: Spacing.spacing216,
  editIcon: Spacing.xxLarge3,
};

export const createStyle = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeAreaContainer: {
      backgroundColor: Color.black,
    },
    safeArea: {
      backgroundColor: theme.colors.background,
      flex: Spacing.xSmall1,
    },
    container: {
      flex: Spacing.xSmall1,
      paddingHorizontal: rw(Spacing.large3),
      marginTop: rh(Spacing.small2),
    },
    editContainer: {
      flex: Spacing.xSmall1,
      marginTop: rh(Spacing.small2),
    },
    setLoc: {
      marginBottom: Spacing.small4,
      color: theme.colors.text,
    },
    setDesc: {
      marginVertical: Spacing.medium2,
    },
    footerBg: {
      height: Spacing.xxxxLarge3,
    },
    imageStyle: {
      height: Spacing.spacing156,
      width: Spacing.spacing156,
      borderRadius: HeightWidth.profilePic / 2,
    },
    formatText: {
      marginBottom: Spacing.small4,
      marginTop: Spacing.medium1,
    },
    innerInputStyle: {
      marginTop: Spacing.small3,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderShadow,
      paddingHorizontal: Spacing.large2,
      borderRadius: BorderRadius.medium2,
      height: Spacing.xxxLarge3,
    },
    inputStyle: {
      borderBottomWidth: BorderWidth.extraSmall,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
    },
    inputContainerStyle: {
      marginTop: Spacing.medium3,
    },
    marginTopLarge1: {
      marginTop: Spacing.large1,
    },
    footerStyle: {
      backgroundColor: Color.transparent,
    },
    ratingButtonBg: {
      backgroundColor: Color.chineseBlack,
    },
    profilePicWrapper: {
      marginVertical: Spacing.large4,
    },
    label: {
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
    },
    starLabel: {
      color: theme.colors.primary,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
    },
    mainLabel: {
      marginBottom: Spacing.medium1,
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
    },
    toggleContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
    },
    normalText: {
      color: theme.colors.text,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Spacing.large3,
      fontFamily: Fonts.workSansMedium,
      width: windowWidth * 0.7,
    },
    paddingVerticalLarge1: {
      paddingVertical: Spacing.large1,
    },
    marginBottomSmall3: {
      marginVertical: Spacing.large1,
    },
    marginVerticalMedium1: {
      marginVertical: Spacing.medium1,
    },
    marginBottomlarge1: {
      marginBottom: Spacing.large1,
    },
    rowFlex: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
    },
    maxPlayerInput: {
      borderWidth: BorderWidth.small1,
      borderColor: Color.shadowGray,
      color: Color.white,
      fontSize: FontSizes.fontMedium1,
      paddingBottom: Spacing.small3,
      fontFamily: Fonts.interRegular,
      borderRadius: BorderRadius.medium2,
      height: Spacing.xxxLarge3,
      flex: Spacing.xSmall1,
      paddingHorizontal: Spacing.large2,
    },
    marginTopLarge: {
      marginTop: Spacing.xLarge2,
    },
    buttonContainer: {
      position: Position.absolute,
      bottom: Spacing.large4,
      alignSelf: Alignment.center,
      backgroundColor: Color.chineseBlack,
      paddingTop: Spacing.small4,
    },
    notAcceptBtnContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      marginVertical: Spacing.medium4,
    },
    paddingBottomXxxxLarge2: {
      paddingBottom: Spacing.xxxxLarge2,
    },
    dropDownStyle: {
      height: Spacing.xxxLarge4,
      borderBottomColor: theme.colors.borderShadow,
      borderBottomWidth: BorderWidth.small1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderShadow,
      paddingHorizontal: Spacing.large2,
      borderRadius: BorderRadius.medium2,
    },
    placeholderStyle: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
    },
    marginLeftLarge2: {
      marginLeft: Spacing.large2,
    },
    paddingHMedium1: {
      paddingHorizontal: Spacing.medium1,
    },
    infoText: {
      color: Color.blue,
      marginLeft: Spacing.medium1,
      lineHeight: Spacing.large2,
    },
    marginBottomMedium1: {
      marginBottom: Spacing.medium1,
    },
    boxDropdown: {
      height: Height.height48,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderShadow,
      borderBottomColor: theme.colors.borderShadow,
      borderRadius: BorderRadius.small4,
      paddingHorizontal: Spacing.medium2,
      justifyContent: Alignment.center,
      flex: Flex.flex1,
    },
    gameInfoView: {
      borderRadius: BorderRadius.medium2,
      backgroundColor: Color.purpleLight,
      padding: Spacing.medium1,
      flexDirection: FlexDirection.row,
      marginVertical: Spacing.medium3,
    },
    marginTopSmall5: {
      marginTop: Spacing.small5,
    },
    automationContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      gap: Spacing.medium2,
      marginTop: Spacing.medium3,
      marginLeft: Spacing.medium3,
    },
    flex1: {
      flex: Flex.flex1,
    },
    marginLeftMedium1: {
      marginLeft: Spacing.medium1,
    },
    stopAutoDescText: {
      marginTop: Spacing.medium1,
      marginLeft: Spacing.medium3,
      lineHeight: Spacing.large2,
    },
    marginTopLarge2: {
      marginTop: Spacing.large2,
    },
    locationMainView: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderShadow,
      paddingHorizontal: Spacing.medium1,
      marginTop: Spacing.large2,
      paddingVertical: Spacing.large2,
      borderRadius: BorderRadius.medium2,
    },
    prevLocationView: {
      backgroundColor: Color.utilGray,
      padding: Spacing.medium1,
      borderRadius: Spacing.medium2,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      marginTop: Spacing.medium1,
    },
    addLocationWrapper: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderShadow,
      borderRadius: BorderRadius.medium2,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium4,
      paddingVertical: Spacing.medium1,
      marginTop: Spacing.large2,
    },
    listHeaderContainerStyle: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingVertical: Spacing.large3,
      paddingHorizontal: Spacing.medium4,
      backgroundColor: theme.colors.cardLocationBg,
      marginBottom: Spacing.large3,
      borderTopLeftRadius: BorderRadius.large2,
      borderTopRightRadius: BorderRadius.large2,
    },
    popupHeaderCrossIcon: {
      padding: Spacing.small2,
    },
    profileEdit: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.primary,
      width: Spacing.xLarge3,
      height: Spacing.xLarge3,
      borderRadius: Spacing.xLarge3 / Spacing.small1,
    },
    locationTextDesc: {
      width: Percentages.percent88,
    },
    flexRow: {
      flexDirection: FlexDirection.row,
    },
  });
