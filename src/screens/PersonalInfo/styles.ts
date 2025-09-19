import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Position,
  Spacing,
  Thickness,
  windowHeight,
} from '@constants/common';
import { rf, rh, rw } from '@utils/commonUtils';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

const HeightWidth = {
  profilePic: 216,
  editIcon: 40,
  smallProfilePic: 156,
  smallEditIcon: 22,
};

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flexGrow: Spacing.xSmall1,
    },
    footer: {
      marginTop: Spacing.large3,
      alignItems: Alignment.center,
    },
    spaceStyle: {
      marginTop: Spacing.medium4,
      marginBottom: Spacing.xxSmall,
    },
    btnLogin: {
      position: Position.absolute,
      bottom: Spacing.large4,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignSelf: Alignment.center,
    },
    spacing16: {
      marginRight: Spacing.medium4,
    },
    spacingBtns: {
      marginTop: Spacing.medium4,
      marginBottom: Spacing.xxSmall,
    },
    width90: {
      width: Percentages.percent90,
    },
    ageNote: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
      lineHeight: Spacing.large3,
    },
    ageContainer: {
      marginTop: Spacing.medium4,
      backgroundColor: theme.colors.searchInputBackground,
      padding: Spacing.medium4,
      borderRadius: Spacing.medium4,
      alignItems: Alignment.baseline,
      alignSelf: Alignment.flex_start,
    },
    profileView: {
      alignSelf: Alignment.center,
      height: HeightWidth.profilePic,
      width: HeightWidth.profilePic,
      borderRadius: HeightWidth.profilePic / 2,
      backgroundColor: theme.colors.background,
    },
    dummyProfileView: {
      height: HeightWidth.smallProfilePic,
      width: HeightWidth.smallProfilePic,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
    marginTop48: {
      marginTop: Spacing.xxxLarge3,
    },
    profileEdit: {
      bottom: Percentages.percent15,
      left: Percentages.percent65,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.primary,
      width: HeightWidth.editIcon,
      height: HeightWidth.editIcon,
      borderRadius: HeightWidth.editIcon / 2,
    },
    imageStyle: {
      height: HeightWidth.profilePic,
      width: HeightWidth.profilePic,
      borderRadius: HeightWidth.profilePic / 2,
    },
    centeredView: {
      flex: 1,
      justifyContent: Alignment.flex_end,
      alignItems: Alignment.center,
      opacity: 0.85,
      backgroundColor: Color.dimGray,
    },
    modalView: {
      width: Percentages.hundred,
      backgroundColor: Color.black,
      borderTopStartRadius: Spacing.large3,
      borderTopEndRadius: Spacing.large3,
      padding: Spacing.large3,
      shadowColor: Color.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    uploadImages: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    width70: {
      width: Percentages.percent70,
    },
    paddingLeft50: {
      paddingLeft: Spacing.xxxLarge4,
    },
    bottomView: {
      backgroundColor: theme.colors.background,
      flexDirection: FlexDirection.row,
      width: Percentages.hundred,
      bottom: Spacing.xLarge2,
      position: Position.absolute,
      justifyContent: Alignment.center,
    },
    padding24: {
      padding: Spacing.large3,
      flex: Spacing.xSmall1,
    },
    marginVert: {
      marginVertical: Spacing.large3,
    },
    check: {
      marginRight: Spacing.small4,
      height: Spacing.large3,
      width: Spacing.large3,
      borderColor: theme.colors.linkColor,
      borderWidth: BorderWidth.small1,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      borderRadius: BorderRadius.small3,
    },
    checkBoxView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginLeft: Spacing.small2,
    },
    width120: { width: 120 },
    rowInputWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginVertical: Spacing.small3,
    },
    countryCodeWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      borderBottomWidth: Thickness.small1,
      borderColor: Color.dimGray,
      paddingVertical: Spacing.medium1,
    },
    countryCodeText: {
      marginRight: Spacing.small2,
      color: theme.colors.text,
    },
    phoneInputParent: {
      marginBottom: Spacing.xxSmall,
    },
    phoneInputWrapper: {
      flex: Spacing.xSmall1,
      marginLeft: Spacing.small3,
    },
    errorViewStyle: {
      flexDirection: FlexDirection.row,
      marginVertical: Spacing.small2,
    },
    errorText: {
      marginLeft: Spacing.small3,
      color: Color.lightSalmonPink,
      fontSize: FontSizes.fontSmall2,
      fontFamily: Fonts.sfProRegular,
    },
    codeArriveText: {
      textAlign: Alignment.center,
    },
    bottomTextWrapper: {
      marginTop: rh(Spacing.medium2),
      alignItems: Alignment.center,
    },
    continueButton: {
      height: rh(Spacing.large2),
      marginBottom: rh(Spacing.small4),
    },
    enterCodeContainer: {
      justifyContent: Alignment.center,
      flex: Spacing.xSmall1,
    },
    continueButtonWrapper: {
      flex: Spacing.spacingPoint2,
      justifyContent: Alignment.center,
    },
    topContainer: {
      flex: Spacing.spacingPoint8,
    },
    otpContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      width: Percentages.percent90,
      marginBottom: rh(Spacing.medium1),
      alignSelf: Alignment.center,
      marginTop: rh(Spacing.large2),
    },
    otpInput: {
      width: rw(Dimension.medium1),
      height: rw(Dimension.medium1),
      borderBottomWidth: Thickness.small1,
      borderColor: Color.aquaMarine1,
      textAlign: Alignment.center,
      color: theme.colors.text,
      fontSize: rf(FontSizes.fontLarge6),
      fontFamily: Fonts.workSansMedium,
      paddingVertical: Spacing.xxSmall,
    },
    backButtonText: {
      alignSelf: Alignment.center,
    },
    phoneNumber: {
      paddingBottom: Spacing.xxSmall,
    },
    howItLooksText: {
      marginTop: Spacing.large3,
      marginBottom: Spacing.small2,
    },
    dropDownStyle: {
      height: Spacing.xxxLarge4,
      borderBottomColor: theme.dark ? Color.dimGray : Color.textLight,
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
    datePicker: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      marginBottom: Spacing.small4,
    },
    width30: { width: Percentages.percent30 },
    bottomsheetView: {
      height: windowHeight / 5,
      marginTop: Spacing.large3,
      marginBottom: Spacing.xxxLarge4,
    },
    closeIcon: {
      alignItems: Alignment.flex_end,
      position: Position.absolute,
      right: Spacing.xxSmall,
      padding: Spacing.small2,
    },
    option: {
      marginHorizontal: Spacing.large3,
    },
    optionUpload: {
      marginHorizontal: Spacing.large2,
    },
    editPhotoView: {
      paddingVertical: Spacing.medium1,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    errorBoxView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginLeft: Spacing.small2,
      marginVertical: Spacing.medium4,
    },
  });
