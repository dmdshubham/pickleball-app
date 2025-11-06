import { StyleSheet } from 'react-native';
import {
  Spacing,
  Dimension,
  FlexDirection,
  Alignment,
  Percentages,
  Fonts,
  FontSizes,
  Position,
  Height,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { isiOS } from '@constants/platform';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      flex: Dimension.xxxxSmall2,
      paddingVertical: Spacing.small2,
    },
    listView: {
      paddingHorizontal: Spacing.large3,
      paddingBottom: Spacing.large3,
    },
    hrFlex: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginBottom: Spacing.small4,
      justifyContent: Alignment.space_between,
    },
    flatlistStyle: {
      gap: Spacing.medium4,
    },
    accessLocationContainer: {
      flex: Dimension.xxxxSmall2,
      marginTop: Spacing.large2,
    },
    header: {
      width: Percentages.hundred,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginBottom: Spacing.medium4,
      justifyContent: Alignment.space_between,
    },
    headingText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.large3,
      color: theme.colors.text,
    },
    headerView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    footerContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      width: Percentages.percent90,
      marginHorizontal: Spacing.medium4,
      marginVertical: Spacing.medium4,
      position: Position.absolute,
      bottom: Height.height80,
      paddingTop: Spacing.medium1,
      backgroundColor: theme.colors.background,
      alignSelf: Alignment.center,
    },
    subHeadingText: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Spacing.large3,
      width: Percentages.percent90,
    },
    cardContainer: {
      backgroundColor: theme.colors.background,
      paddingHorizontal: Spacing.xxSmall,
      paddingBottom: Spacing.xxSmall,
    },
    titleContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      width: Percentages.hundred,
      marginBottom: Spacing.small4,
      paddingHorizontal: Spacing.medium4,
    },
    dateTimeContainer: {
      paddingHorizontal: Spacing.medium4,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      gap: Spacing.small5,
      marginBottom: Spacing.small4,
    },
    text: {
      fontFamily: Fonts.interRegular,
      color: theme.colors.text,
      fontSize: FontSizes.fontSmall4,
      marginLeft: Spacing.small5,
    },
    textView: {
      flexDirection: FlexDirection.row,
      width: Percentages.percent50,
      paddingHorizontal: Spacing.medium4,
      marginTop: Spacing.small4,
    },
    cardBottom: {
      backgroundColor: theme.colors.locationBg,
      width: Percentages.hundred,
      paddingHorizontal: Spacing.medium4,
      flexDirection: FlexDirection.row,
      paddingVertical: Spacing.medium2,
      borderBottomLeftRadius: Spacing.medium4,
      borderBottomRightRadius: Spacing.medium4,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      marginTop: Spacing.small4,
    },
    footerView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
    favView: {
      height: Spacing.large3,
      width: Spacing.large3,
      borderRadius: Spacing.medium2,
      backgroundColor: theme.colors.favView,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    emptyView: { alignSelf: Alignment.center, width: Percentages.percent90 },
    lastRow: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      width: Percentages.hundred,
      alignItems: Alignment.center,
    },
    marginBottom200: { marginBottom: Spacing.spacing200 },
    organiserName: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Spacing.large3,
      color: theme.colors.primary,
      textAlign: Alignment.right,
      paddingRight: Spacing.medium4,
      marginTop: Spacing.small4,
    },
    thirdRow: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      paddingRight: Spacing.medium4,
    },
    organiserMore: {
      textAlign: Alignment.right,
      flexShrink: Dimension.xxxxSmall2,
      maxWidth: Percentages.percent60,
    },
    mapView: {
      flex: Dimension.xxxxSmall2,
      flexGrow: Dimension.xxxxSmall2,
    },
    gameListStyle: {
      paddingBottom: Spacing.xxxxLarge2,
    },
    lastRowName: {
      paddingLeft: Spacing.medium2,
      marginTop: Spacing.small2,
      marginBottom: Spacing.xxSmall,
    },
    hostIcon: {
      marginLeft: Spacing.small5,
    },
    dropdownContainer: {
      height: isiOS ? Height.height180 : Height.height190,
    },
  });
