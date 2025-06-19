import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Position,
  Spacing,
  windowWidth,
} from '../../constants/common';
import { isiOS } from '@constants/platform';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: Spacing.xSmall1,
      backgroundColor: Color.black,
    },
    topView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.large3,
      paddingVertical: Spacing.medium2,
    },
    stepperContainer: {
      width: windowWidth * 0.8,
    },
    scrollViewContent: {
      flexGrow: Spacing.xSmall1,
      paddingBottom: Dimension.xxxxLarge2,
      paddingHorizontal: Spacing.medium4,
    },
    subcontainer: {
      flexGrow: Spacing.xSmall1,
      marginVertical: Spacing.large1,
    },
    sectionLabel: {
      marginTop: Spacing.large2,
    },
    row: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      marginBottom: Spacing.medium2,
    },
    singleButton: {
      marginBottom: Spacing.medium1,
    },
    rowButtons: {
      width: Percentages.percent48,
      justifyContent: Alignment.space_between,
    },
    textWrapper: {
      marginTop: Spacing.medium2,
    },
    marginTop24: {
      marginTop: Spacing.large3,
    },
    selectTimeContainer: {
      backgroundColor: Color.dimGray,
      opacity: 0.95,
      alignItems: Alignment.center,
      flex: Flex.flex1,
      justifyContent: Alignment.center,
    },
    selectView: {
      backgroundColor: theme.colors.background,
      padding: Spacing.large3,
      width: Percentages.percent90,
      borderRadius: Spacing.medium4,
      textAlign: Alignment.center,
    },
    selectSubContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    selectSubView: {
      borderBottomWidth: Spacing.xSmall1,
      borderColor: theme.colors.defalutButtonBackground,
    },
    textStyle: {
      color: theme.colors.text,
      paddingBottom: isiOS ? 5 : Spacing.xxSmall,
      fontFamily: Fonts.workSansMedium,
      fontSize: Spacing.large2,
    },

    btnLogin: {
      marginTop: Spacing.medium4,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    spacing16: {
      marginRight: Spacing.medium4,
    },
    availabileTimeView: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      paddingVertical: Spacing.small4,
      marginBottom: Spacing.medium4,
      backgroundColor: theme.colors.searchInputBackground,
      borderRadius: Spacing.xLarge2,
    },
    crossIcon: {
      right: Spacing.medium4,
      position: Position.absolute,
    },
    footerBg: {
      height: Height.height80,
      width: Percentages.hundred,
      backgroundColor: theme.colors.background,
    },
    absoluteModalContainer: {
      height: Percentages.hundred,
      width: Percentages.hundred,
      justifyContent: Alignment.center,
      position: Position.absolute,
      zIndex: Spacing.xSmall1,
    },
    container1: {
      width: Percentages.hundred,
      backgroundColor: Color.chineseBlack,
      borderRadius: BorderRadius.medium1,
      paddingVertical: Spacing.medium2,
    },
    row1: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    column: {
      flex: Flex.flex1,
      marginRight: Spacing.small4,
    },
    label: {
      color: Color.white,
      fontFamily: Fonts.workSansMedium,
      marginBottom: Spacing.small3,
      fontSize: FontSizes.fontSmall4,
    },
    selectBox: {
      borderWidth: Spacing.xSmall1,
      borderColor: Color.dimGray,
      borderRadius: Spacing.small4,
      paddingVertical: Spacing.medium1,
      paddingHorizontal: Spacing.medium2,
      backgroundColor: Color.chineseBlack,
      justifyContent: Alignment.center,
    },
    selectText: {
      color: Color.white,
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontMedium1,
    },
    deleteButton: {
      justifyContent: Alignment.flex_end,
      alignItems: Alignment.center,
      marginTop: Spacing.large2,
      padding: Spacing.small4,
    },
    container2: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
    },
    selectTimeStyle: {
      width: Percentages.hundred,
      height: Spacing.xSmall1,
      backgroundColor: Color.dimGray,
      alignSelf: Alignment.center,
    },
    titleStyle: { fontSize: FontSizes.fontSmall4, textAlign: Alignment.right },
    crossIconStyle: {
      paddingRight: Spacing.medium4,
      paddingBottom: Spacing.medium4,
      alignItems: Alignment.flex_end,
    },
    // ----------------
    dayTxt: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: Color.white,
      lineHeight: Height.height24,
    },
    addTimeTxt: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontSmall4,
      color: Color.white,
      lineHeight: Height.height20,
    },
    selectTimeHeading: {
      marginTop: Spacing.large3,
      marginLeft: Spacing.large3,
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontLarge2,
      color: Color.white,
      lineHeight: Height.height32,
    },
    selectTimeSubHeading: {
      marginLeft: Spacing.large3,
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontMedium1,
      color: Color.white,
      lineHeight: Height.height24,
      marginBottom: Spacing.large3,
    },
    cardStyle: {
      marginHorizontal: Spacing.large3,
      paddingVertical: Spacing.medium2,
      paddingHorizontal: Spacing.medium4,
      backgroundColor: Color.chineseBlack,
      borderWidth: BorderWidth.small1,
      borderColor: Color.raisinCharcoal,
    },
    cardView: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    divider: {
      height: Height.height1,
      backgroundColor: Color.dimGray,
      width: Percentages.hundred,
      marginTop: Spacing.medium2,
    },
  });
