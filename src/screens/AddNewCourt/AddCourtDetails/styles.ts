import { PixelRatio, StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  CountInt,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Percentages,
  PointValue,
  Position,
  Spacing,
  textDecorationLine,
  Thickness,
  Width,
  windowWidth,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { getDropdownHeight } from '@apis/Utils/utils';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex:Spacing.xSmall1,
      flexGrow: Spacing.xSmall1,
      paddingHorizontal: Spacing.large3,
      paddingBottom: Spacing.xxxxLarge3,
    },
    locView: {
      backgroundColor: Color.greyDark,
      padding: Spacing.medium2,
      borderRadius: BorderRadius.medium4,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center
    },
    locText: {
      fontFamily: Fonts.sfProRegular,
      fontSize: FontSizes.fontMedium1,
      flex: Spacing.xSmall1,
      marginHorizontal: Spacing.medium1,
    },
    locationName: {
      fontFamily: Fonts.sfProRegular,
      fontSize: FontSizes.fontMedium1,
      marginTop: Spacing.large3,
      marginBottom: Spacing.small4
    },
    imageView: {
      alignItems: Alignment.flex_start,
    },
    courtAmenitiesView: {
      marginTop: Spacing.xxSmall,
    },
    scrollStyle: {
      flex: Spacing.xSmall1,
      marginTop: Spacing.large2,
    },
    tabContainer: {
      marginBottom: Spacing.large3,
      marginTop: Spacing.large3,
    },
    courtName: {
      fontFamily: Fonts.sfProRegular,
      fontSize: FontSizes.fontMedium1,
    },
    courtNameInput: {
      borderBottomColor: Color.dimGray,
      borderBottomWidth: BorderWidth.small1,
      paddingVertical: Spacing.medium1,
      fontSize: FontSizes.fontLarge2,
      marginBottom: Spacing.large3,
    },
    rowInputWrapper: {
      flexDirection: FlexDirection.row,
      marginTop: Spacing.small4,
      zIndex: CountInt.countMinus1,
    },
    countryCodeWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingVertical: Spacing.small4,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      paddingHorizontal: Spacing.large2,
      borderRadius: BorderRadius.medium2,
      height: Spacing.xxxLarge3,
    },
    inputWrapper: {
      flex: Spacing.xSmall1,
      marginLeft: Spacing.small4,
    },
    addressInnerInputStyle: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      paddingHorizontal: Spacing.medium2,
      borderRadius: BorderRadius.medium2,
      width: windowWidth * 0.77,
      fontSize:FontSizes.fontMedium1,
      justifyContent:Alignment.space_between,
      position: Position.relative,
      left: Dimension.xxxxSmall1,
      right: Dimension.xxxxSmall1,
      zIndex: CountInt.count10,
      paddingRight: Spacing.large3,

    },
    toggleContainerStyle: {
      backgroundColor: theme.colors.primary,
      paddingHorizontal: Spacing.medium2,
      borderRadius: BorderRadius.extraLarge,
      alignItems: Alignment.center,
      height: Spacing.xLarge3,
      width: Spacing.xLarge3,
      marginBottom: Spacing.medium1,
      alignSelf: Alignment.flex_end,
      borderWidth: BorderWidth.small1,
      
    },
    innerInputStyle: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      paddingHorizontal: Spacing.medium2,
      borderRadius: BorderRadius.medium2,
      height: Spacing.xxxLarge3,
    },
    inputStyle: {
      borderBottomWidth: BorderWidth.extraSmall,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
    },
    inputContainerStyle: {
      marginTop: Spacing.large1,
      zIndex: CountInt.countMinus1,
    },
    addressInputContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
    },
    inputContainerStyle24: {
      marginTop: Spacing.large3,

    },
    parentStyle:{
      marginBottom:Width.width0
    },
    divider:{
      width: Percentages.hundred,
      height: Height.height1,
      marginVertical: Spacing.medium4,
      backgroundColor: theme.colors.borderLine,
      zIndex:CountInt.countMinus1,
   
    },
    dropDownStyle: {
      height: Spacing.xxxLarge4,
      borderBottomColor: theme.colors.borderLine,
      borderBottomWidth: BorderWidth.small1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      paddingHorizontal: Spacing.large2,
      borderRadius: BorderRadius.medium2,
    },
    placeholderStyle: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
    },
    label: {
      marginBottom: Spacing.small3,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
    },
    countrySearchStyle:{
      fontSize: PixelRatio.roundToNearestPixel(isiOS ? FontSizes.fontMedium1:FontSizes.fontSize10),
      includeFontPadding: false, 
      borderRadius: BorderRadius.medium1,
      color: Color.white,
    },
    toggleContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      marginTop: Spacing.medium2,
    },
    normalText: {
      fontSize: FontSizes.fontMedium1,
      fontWeight:FontWeight.medium,
      lineHeight: Spacing.large3,
      fontFamily: Fonts.workSansMedium,
      width: windowWidth * 0.6,
    },
    contentTextStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      lineHeight: FontSizes.fontMedium3,
      marginBottom: Spacing.small5,
    },
    alertBoxContainer: {
      width: Percentages.percent85,
    },
    alertModalButtonWrapper: {
      flexDirection: FlexDirection.rowReverse,
    },
    paraStyle:{
      marginTop: Spacing.medium4
    },
    textInputContainer: {
      flexDirection:FlexDirection.row,
      justifyContent:Alignment.space_between,
      borderWidth:0,
      borderColor: theme.colors.borderLine,
      borderRadius:Spacing.medium2,
      backgroundColor: Color.transparent,
      height: Dimension.medium3,
      alignItems: Alignment.center,
      zIndex: CountInt.count999,

    },
    textInput: {
      flex: Spacing.xSmall1,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
      paddingLeft: Spacing.xxSmall,
      marginBottom:Spacing.xxSmall,
      backgroundColor: Color.transparent,
    },
    listView: {
      width: windowWidth * 0.75,
      borderRadius: BorderRadius.medium1,
      marginTop: Spacing.small4,
      paddingHorizontal: Spacing.medium1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.border,
      position: Position.absolute,
      top: Percentages.hundred,
      left: -Spacing.small4,
      right: 0,
      zIndex: CountInt.count9,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: PointValue.point2,
      backgroundColor:theme.colors.background,
      maxHeight: getDropdownHeight() ,
    },
    description: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.sfProRegular,
      color: theme.colors.text,
    },
    row: {
      backgroundColor: theme.colors.background,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: theme.colors.border,
    },
    poweredContainer: {
      display:textDecorationLine.none,
    },
    errorStyle:{
      borderColor: theme.colors.errorBorderColor,
      borderWidth: BorderWidth.small1,
      borderBottomColor: theme.colors.errorBorderColor,
    },
    errorText:{
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.workSansMedium,
      color: theme.colors.errorBorderColor,
      marginTop: Spacing.small4,
    },
    zIndexLow:{
      zIndex:CountInt.countMinus1
    },
    marginTop10:{
      marginTop: Spacing.large1
    },
    searchInputStyle:{
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium1,
    },
    flex1:{
      flex: Dimension.xxxxSmall2
    }
  });
