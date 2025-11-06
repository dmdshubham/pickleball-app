import { StyleSheet } from 'react-native';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { Alignment, Fonts, BorderWidth, FlexDirection, FontSizes, FontWeight, Spacing, Percentages, BorderRadius, Radius, Width, Flex } from '@constants/common';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: Flex.flex1,
    },
    wheatherContainer: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      marginTop: Spacing.large3,
      flexDirection: FlexDirection.row,
      backgroundColor: theme.colors.courtCardBG,
      width: Percentages.hundred,
      padding: Spacing.medium2,
      borderRadius: BorderRadius.medium4,
    },
    leftSection: {
      alignItems: Alignment.flex_start,
      width:Percentages.percent23,
    },
    rightSection: {
      width: Percentages.percent75,
      flex: Flex.flex1,
    },
    iconDegree: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginRight: Spacing.medium2,
    },
    degreeTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium5,
      fontWeight: FontWeight.medium,
      marginLeft: Spacing.small2,
      color: theme.colors.text,
    },
    weatherInfo: {
    },
    bottomBorder:{
      marginVertical:Spacing.small4,
      borderBottomWidth:BorderWidth.small1,
      borderBottomColor:theme.colors.borderLine,  
    },
    temperatureToggle: {
      marginTop:Spacing.medium1,
      flexDirection: FlexDirection.row,
      backgroundColor: theme.colors.locationBg,
      borderRadius: BorderRadius.extraLarge,
      padding: Spacing.small1,
      marginBottom: Spacing.medium1,
    },
    toggleButton: {
      paddingHorizontal: Spacing.small3,
      paddingVertical: Spacing.small1,
      borderRadius: BorderRadius.extraLarge,
      minWidth: Spacing.xLarge2,
      alignItems: Alignment.center,
    },
    activeToggle: {
      backgroundColor: theme.colors.primary,
      borderRadius: BorderRadius.large50,
    },
    weatherDetails: {
      flexDirection:FlexDirection.row,
      width:Percentages.hundred,
      justifyContent:Alignment.space_between,
    },
    detailText: {
      marginBottom: Spacing.small1,
      textAlign: Alignment.right,
    },
  });
