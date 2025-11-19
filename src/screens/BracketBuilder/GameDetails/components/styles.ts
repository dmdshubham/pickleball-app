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
  Width,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: Flex.flex1,
    },
    headerTabsContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      borderBottomWidth: BorderWidth.small1,
      borderColor: Color.tabUnselected,
      marginBottom: Spacing.medium4,
    },
    titleButtonStyle: {
      margin: Spacing.medium4,
    },
    selectedBorder: {
      height: Height.height1,
      width: Percentages.percent50,
      position: Position.absolute,
      left: Spacing.xxSmall,
      backgroundColor: Color.white,
      bottom: Spacing.xxSmall,
    },
    scheduleTabSelectedStyle: {
      right: Spacing.xxSmall,
      left: null,
    },
    fullBorderStyle: {
      width: Percentages.hundred,
      alignSelf: Alignment.center,
    },
    justifyContent: {
      justifyContent: Alignment.center,
      marginHorizontal: Spacing.medium4,
    },
    iconTextContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginBottom: Spacing.medium4,
    },
    locationIconStyle: {
      right: rw(Spacing.small1),
    },
    iconWrapperStyle: {
      flex: Flex.flexPoint1,
      alignItems: Alignment.flex_start,
    },
    rightIconWrapperStyle: {
      alignItems: Alignment.flex_end,
      alignSelf: Alignment.flex_end,
      padding: Spacing.small1,
    },
    separatorLine: {
      height: Height.height1,
      width: Percentages.hundred,
      alignSelf: Alignment.center,
      backgroundColor: Color.tabUnselected,
      marginVertical: Spacing.large3,
    },
    playerRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium4,
      paddingVertical: Spacing.medium1,
      backgroundColor: Color.white,
      borderRadius: BorderRadius.small4,
      marginRight: Spacing.medium2,
    },
    touchableRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium2,
      paddingVertical: Spacing.medium1,
      backgroundColor: Color.greyDark,
    },
    childrenWrapper: {
      padding: Spacing.medium4,
    },
    infoTabContainer: {
      paddingHorizontal: Spacing.large3,
      flexDirection: 'row',
      alignItems: 'center',
    },
    scheduleDateTextStyle: {
      marginHorizontal: Spacing.medium1,
      marginBottom: Spacing.medium4,
    },
    userStatusRowContainerStyle: {
      marginBottom: Spacing.medium4,
    },
    statusTextStyle: {
      textTransform: 'capitalize',
    },
    countTextStyle: {
      marginRight: Spacing.small4,
    },
    wantToPlayButton: {
      marginTop: Spacing.medium2,
    },
    gameDayTextStyle: {
      width: Percentages.percent80,
    },
    locationTextStyle: {
      width: Percentages.percent95,
    },
    selectedBackground: {
      backgroundColor: Color.purpleLight,
    },
    playerCardStyle: {
      backgroundColor: theme.colors.background,
      padding: Spacing.medium2,
      borderRadius: BorderRadius.medium2,
      flexDirection: FlexDirection.row,
    },
    openRowCardStyle: {
      borderTopRightRadius: Spacing.xxSmall,
      borderBottomRightRadius: Spacing.xxSmall,
    },
    playerCardImageWrapper: {
      marginRight: Spacing.medium2,
      alignItems: Alignment.center,
    },
    playerCardImageStyle: {
      height: Dimension.medium3,
      width: Dimension.medium3,
      borderRadius: Dimension.xSmall1,
      marginBottom: Spacing.medium2,
    },
    iconWrapper: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      borderRadius: BorderRadius.small4,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium2,
      height: Dimension.xSmall2,
    },
    swipeLeftButton: {
      width: Width.width87,
      height: Percentages.hundred,
      backgroundColor: Color.swipeGreen,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      overflow: 'hidden',
    },
    swipeRightButton: {
      width: Width.width87,
      height: Percentages.hundred,
      backgroundColor: Color.playerSwipeChatBG,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    swipeRightButtonStyle: {
      borderTopRightRadius: BorderRadius.medium2,
      borderBottomRightRadius: BorderRadius.medium2,
    },
    swipeRightEditButton: {
      width: Width.width87,
      height: Percentages.hundred,
      backgroundColor: Color.playerSwipeEditBG,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      borderTopRightRadius: BorderRadius.medium2,
      borderBottomRightRadius: BorderRadius.medium2,
    },
    playerListStyle: {
      marginTop: Spacing.large3,
    },
    swipeRowWrapper: {
      flexDirection: FlexDirection.row,
    },
    playerCardMargin: {
      marginLeft: Spacing.medium4,
      marginRight: Spacing.medium4,
    },
    activePlayerCardMargin: {
      marginLeft: Spacing.xxSmall,
    },
    itemSeparator: {
      height: Height.height16,
    },
    threeDotsIconStyle: {
      position: Position.absolute,
      padding: Spacing.medium2,
      right: Spacing.xxSmall,
    },
    transparentBackground: {
      backgroundColor: Color.transparent,
    },
    indicatorWrapper: {
      marginTop: Spacing.large2,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    playerCardNameTextStyles: {
      width: Percentages.percent80,
    },
    playerTextWrapper: {
      width: Percentages.percent75,
      height: Percentages.hundred,
    },
    buttonRowWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      flex: Flex.flexPoint1,
      justifyContent: Alignment.space_between,
    },
    buttonTextStyle: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
    },
    pauseModalContainer: {
      height: Percentages.percent90,
      paddingHorizontal: Spacing.medium4,
    },
    modalHeaderContainer: {
      backgroundColor: Color.textLight,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      height: Height.height64,
      borderTopLeftRadius: Spacing.large3,
      borderTopRightRadius: Spacing.large3,
      paddingLeft: Spacing.large3,
      paddingRight: Spacing.medium2,
      justifyContent: Alignment.space_between,
    },
    sheetContainerStyle: {
      paddingHorizontal: Spacing.xxSmall,
      height: Percentages.percent95,
    },
    topFlexContainer: {
      flex: Flex.flexPoint9,
      paddingVertical: Spacing.medium4,
    },
    toggleViewContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingVertical: Spacing.medium2,
      marginBottom: Spacing.medium4,
    },
  });
