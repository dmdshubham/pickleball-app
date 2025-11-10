import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  FontSizes,
  Alignment,
  Fonts,
  Height,
  BorderWidth,
  Dimension,
  FlexDirection,
  Percentages,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { Overflow } from '@enums/ENUM';
import { rh, rw } from '@utils/commonUtils';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    mainContainer: {
      backgroundColor: theme.colors.findContactBackground,
      flex: Spacing.xSmall1,
    },
    container: {
      flex: Spacing.xSmall1,
      paddingRight: Spacing.medium3,
      paddingBottom: Spacing.large4,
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
      marginBottom: Spacing.medium1,
      marginTop: Spacing.small3,
    },
    inputContainer: {
      width: Percentages.percent80,
      justifyContent: Alignment.center,
    },
    searchInput: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
      paddingVertical: Spacing.xxSmall,
      color: theme.colors.text,
    },
    semiContainer: {
      justifyContent: Alignment.flex_end,
      flex: Spacing.xSmall1,
    },
    skipButton: {
      height: Spacing.large3,
      width: Spacing.xxxxLarge1,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      alignSelf: Alignment.flex_end,
      marginTop: Spacing.small3,
    },
    skipHeader: {
      color: Color.aquaMarine1,
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.sfProRegular,
    },
    titleText: {
      color: theme.colors.text,
      fontSize: FontSizes.fontLarge2,
      fontFamily: Fonts.workSansMedium,
      textAlign: Alignment.center,
      alignSelf: Alignment.center,
      width: Height.height300,
      lineHeight: Spacing.xxLarge3,
      marginTop: Spacing.medium4,
    },
    semiTitleText: {
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.sfProRegular,
      textAlign: Alignment.center,
      alignSelf: Alignment.center,
      lineHeight: Spacing.large3,
      marginTop: Spacing.medium4,
      paddingHorizontal: Spacing.xxLarge1,
    },
    descriptionText: {
      color: Color.aquaMarine1,
      fontSize: FontSizes.fontSmall2,
      fontFamily: Fonts.sfProRegular,
      textAlign: Alignment.center,
      alignSelf: Alignment.center,
      lineHeight: Spacing.large3,
      marginTop: Spacing.medium4,
      paddingHorizontal: Spacing.xxLarge1,
    },
    buttonContainer: {
      marginBottom: Spacing.large2,
    },
    nameText: {
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
    },
    mobileText: {
      color: Color.gray,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
    },
    imageWrapper: {
      borderWidth: BorderWidth.extraSmall1,
      borderColor: Color.white,
      overflow: Overflow.HIDDEN,
    },
    defaultImage: {
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      borderRadius: Dimension.xSmall3 / 2,
      height: Dimension.xSmall3,
      width: Dimension.xSmall3,
      backgroundColor: Color.lightGrey,
    },
    contactView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.large2,
    },
    marginLeftMedium3: {
      marginLeft: Spacing.medium3,
    },
    enableBtnContainer: {
      paddingTop: Spacing.medium1,
      paddingHorizontal: rw(Spacing.medium4),
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.center,
      width: Percentages.hundred,
      alignItems: Alignment.center,
    },
    textColor: {
      color: theme.colors.background,
    },
    separator: {
      height: Spacing.xSmall1,
      backgroundColor: theme.colors.border,
    },
    buttonStyle: {
      width: Percentages.percent50,
      color: Color.white,
    },
    continueButtonWrapper: {
      width: Percentages.percent90,
      alignSelf: Alignment.center,
      justifyContent: Alignment.center,
    },
    continueButton: {
      height: rh(Spacing.large2),
      marginBottom: rh(Spacing.medium4),
    },
    limitedContactsHint: {
      width: Percentages.percent92,
      flexDirection: FlexDirection.row,
      backgroundColor: theme.colors.border,
      padding: Spacing.medium2,
      marginHorizontal: Spacing.medium3,
      marginBottom: Spacing.medium2,
      borderRadius: Spacing.small2,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
    },
    hintText: {
      width: Percentages.percent50,
      color: theme.colors.text,
      fontSize: FontSizes.fontSmall3,
      fontFamily: Fonts.interRegular,
      marginBottom: Spacing.small2,
    },
    hintButton: {
      width: Percentages.percent45,
      backgroundColor: 'transparent',
      height: rh(Spacing.medium4),
      alignSelf: Alignment.center,
    },
    hintButtonText: {
      color: theme.colors.primary,
      fontSize: FontSizes.fontSmall3,
    },
    btnTitleStyle: { alignSelf: Alignment.center },
    btnContainer: {
      alignSelf: Alignment.center,
      width: Percentages.percent50,
      marginTop: Spacing.large3,
      backgroundColor: theme.colors.background,
      borderWidth: Height.height1,
      borderColor: theme.colors.primary,
    },
    containerTitle:{
      paddingHorizontal: Spacing.medium4,
      paddingVertical:Spacing.medium2,
    }
  });
