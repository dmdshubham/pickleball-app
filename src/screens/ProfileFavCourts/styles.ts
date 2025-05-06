import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  FontSizes,
  FontWeight,
  Percentages,
  Spacing,
  windowHeight,
  windowWidth,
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
      width: Percentages.percent90,
      height:Spacing.large3,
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
      width: Percentages.percent10,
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
      paddingHorizontal:Spacing.medium2,
      paddingTop:Spacing.medium2,
      flexDirection: FlexDirection.column,
    },
    courtListContainer: {
      flex: Dimension.xxxxSmall2,
    },
    courtImage:{
      width: windowWidth * 0.34, 
      height: windowHeight * 0.13,
      borderRadius: Spacing.small4,
      marginVertical: Spacing.medium3,
    },
    courtItemContainer: {
      paddingHorizontal: Spacing.medium2,
      flexDirection: FlexDirection.row,
      alignItems:Alignment.center ,
      width: windowWidth - windowWidth * 0.45
    },
   
    cardBottom: {
      backgroundColor: Color.greyDark,
      width: Percentages.hundred,
      paddingHorizontal: Spacing.medium4,
      flexDirection: FlexDirection.row,
      paddingVertical: Spacing.small4,
      borderBottomLeftRadius: Spacing.medium4,
      borderBottomRightRadius: Spacing.medium4,
      justifyContent: Alignment.space_between,
    },
    text: {
      color: Color.aquaMarine1,
      fontSize: FontSizes.fontSmall4,
      marginLeft: Spacing.small5,
      marginRight:Spacing.medium4,
    },
    playingText: {
      color: Color.arcticLime,
      fontSize: FontSizes.fontSmall4,
      marginLeft: Spacing.small5,
    },
    footerView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    flexFull:{
      flexDirection: FlexDirection.row,
    },
    overrideCardStyle:{
      backgroundColor: theme.colors.findContactBackground,
      padding: Spacing.xxSmall,
    },
    courtTitle:{
      lineHeight: Spacing.large3, fontWeight: FontWeight.semiBold
    }
  });
