import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  FontSizes,
  Percentages,
  Spacing,
  windowHeight,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      flexGrow: 1,
      paddingTop: Spacing.large3,
    },
    flexGrow: {
      flexGrow: Dimension.xxxxSmall2,
    },
    hrFlex: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.large3,
    },
    subContainer: {
      marginTop: Spacing.large3,
      flex: Dimension.xxxxSmall2,
    },
    listView: {
      paddingHorizontal: Spacing.large3,
      paddingBottom: Dimension.xxSmall1,
    },
    mapView: {
      flex: Dimension.xxxxSmall2,
      flexGrow: Dimension.xxxxSmall2,
    },
    noCourtsView: {
      marginHorizontal: Spacing.large3,
    },
    topViewContainer: {
      paddingHorizontal: Spacing.large3,
    },
    flatListContainer: {
      marginTop: Spacing.medium1,
      flex: Dimension.xxxxSmall2,
    },
    viewPadding: {
      paddingHorizontal: Spacing.large3,
      paddingBottom: Dimension.xxSmall1,
    },
    footerContainer: {
      backgroundColor: theme.colors.background,
      padding: Spacing.xLarge2,
      height: Dimension.xxxxLarge2,
    },
    cardTextItem: {
      width: Percentages.percent80,
    },
    opensText: {
      marginTop: Spacing.small4,
      lineHeight: Dimension.xSmall1,
    },
    textBottomSpace: {
      marginBottom: Spacing.large3,
    },
    animatedView: {
      marginHorizontal: Spacing.large3,
    },
    animatedHeading: {
      fontSize: FontSizes.fontLarge6,
      color: theme.colors.text,
    },
    animatedSubHeading: {
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
      marginVertical: Spacing.medium1,
    },
    favItemBorder: {
      borderColor: theme.colors.linkColor,
      borderWidth: BorderWidth.small1,
    },
    defaultBorder: {
      borderColor: theme.colors.searchInputBackground,
      borderWidth: BorderWidth.small1,
    },
    mapStyles: {
      height: Percentages.hundred,
    },
    iconContainer: {
      width: Percentages.percent20,
      alignItems: Alignment.flex_end,
    },
    badgeContainer: {
      alignSelf: Alignment.flex_start,
      borderColor: theme.colors.text,
      borderWidth: BorderWidth.small1,
      borderRadius: BorderRadius.large4,
      paddingHorizontal: Spacing.medium4,
      paddingVertical: Spacing.small4,
      marginTop: Spacing.medium2,
    },
    distanceContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.small4,
    },
    cardContainer: {
      flexDirection: FlexDirection.row,
    },
    courtListContainer: {
      flex: Dimension.xxxxSmall2,
    },
  });
