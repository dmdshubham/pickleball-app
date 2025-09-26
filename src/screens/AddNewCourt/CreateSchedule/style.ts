import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  FontSizes,
  FontWeight,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';


export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex:Dimension.xxxxSmall2,
    },
    header: {
      flexDirection: FlexDirection.row,
      justifyContent:Alignment.space_between,
      alignItems: Alignment.center,
      padding: Spacing.medium4,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: theme.colors.borderLine,
    },
    headerTitle: {
      fontSize: FontSizes.fontMedium1,
      fontWeight:FontWeight.medium,
    },
    scrollView: {
      flex:Dimension.xxxxSmall2,
      marginBottom:Spacing.xxxLarge4
    },
    expandedView: {
      padding: Spacing.medium4,
    },
    expandedTitle: {
      fontSize: FontSizes.fontMedium3,
      fontWeight: FontWeight.semiBold,
      marginBottom: Spacing.small2,
    },
    expandedSubtitle: {
      fontSize: FontSizes.fontMedium1,
      marginBottom: Spacing.large3,
    },
    dayContainer: {
      backgroundColor: theme.colors.courtCardBG,
      borderColor: theme.colors.borderLine,
      borderWidth: BorderWidth.small1,
      borderRadius: BorderRadius.medium2,
      marginBottom: Spacing.medium2,
      overflow: 'hidden',
    },
    dayHeader: {
      flexDirection: FlexDirection.row,
      justifyContent:Alignment.space_between,
      alignItems: Alignment.center,
      padding: Spacing.medium4,
    },
    dayText: {
      fontSize: FontSizes.fontMedium1,
      fontWeight:FontWeight.medium,
    },
    addButton: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    addButtonText: {
      marginLeft: Spacing.small2,
    },
    timeSlots: {
      paddingVertical: Spacing.medium4,
      paddingLeft: Spacing.medium4,
      paddingRight:Spacing.small3,
      borderTopColor:theme.colors.borderLine,
      borderTopWidth:BorderWidth.small1,
      paddingTop: Spacing.medium2,
    },
    timeSlotRow: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    timeInputGroup: {
      flex:Dimension.xxxxSmall2,
      marginRight: Spacing.small4,
    },
    timeLabel: {
      fontSize:FontSizes.fontMedium1,
      marginBottom: Spacing.small4,
    },
    deleteButton: {
      paddingHorizontal: Spacing.small4,
      marginTop: Spacing.medium4,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    footer: {
      flexDirection: FlexDirection.row,
    },
    footerButton:{
      paddingHorizontal: Spacing.large2, paddingBottom: Spacing.xxSmall
    }
  
  });
