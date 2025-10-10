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
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';
export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    dateContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      backgroundColor: Color.transparent,
      paddingHorizontal: Spacing.large2,
      paddingVertical: Spacing.small4,
      borderRadius: Spacing.large3,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.primary,
      width: Percentages.percent70,
    },
    calendarIcon: {
      fontSize: Spacing.medium4,
      marginRight: Spacing.small4,
    },
    dateText: {
      fontSize: FontSizes.fontMedium1,
      flex: Dimension.xxxxSmall2,
      textAlign: Alignment.center,
    },
    tabsContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      flexWrap: FlexDirection.wrap,
    },
    tab: {
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      paddingTop: Spacing.medium2,
      paddingBottom: Spacing.small4,
      borderRadius: BorderRadius.medium4,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.primary,
    },
    activeTab: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    tabLabel: {
      color: theme.colors.text,
      fontSize: FontSizes.fontSmall2,
      fontFamily: Fonts.workSansMedium,
      paddingTop: Spacing.small3,
    },
    activeTabLabel: {
      color: theme.colors.textInActive,
    },
    rowContainerStyle: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginBottom: Spacing.medium2,
      width: Percentages.hundred,
      justifyContent: Alignment.space_between,
    },
    buttonWidth: {
      width: Percentages.hundred,
    },
    inviteTabButton: {
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      borderRadius: BorderRadius.medium4,
      borderWidth: BorderWidth.small1,
      borderColor: Color.arcticLime,
      flexDirection: FlexDirection.rowReverse,
      gap: Spacing.medium1,
      paddingVertical: Spacing.small3,
      paddingHorizontal: Spacing.large2,
      minHeight: Height.height64,
    },
    inviteTextLabel: {
      color: Color.white,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansSemiBold,
      lineHeight: Spacing.large3,
      paddingTop: Spacing.xxSmall,
    },
    plusIconBackground: {
      backgroundColor: Color.arcticLime,
      height: Dimension.xSmall3,
      width: Dimension.xSmall3,
      borderRadius: Dimension.xSmall3 / CountInt.count2,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    singleTabContainer: {
      justifyContent: Alignment.center,
    },
    playSettingLabel: {
      color: theme.colors.primary,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansSemiBold,
      marginRight: Spacing.small4,
    },
    rowFlex: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      marginBottom: Spacing.medium3,
    },
    currentGameDayFullText: {
      marginTop: Spacing.medium4,
    },
    goToTextStyle: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      marginTop: Spacing.medium3,
    },
    connectPartnerButton: {
      backgroundColor: Color.deepGreen,
      borderRadius: BorderRadius.large5,
      marginVertical: Spacing.medium4,
    },
  });
