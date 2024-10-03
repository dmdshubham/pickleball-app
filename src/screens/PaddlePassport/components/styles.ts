import {
    Alignment,
    BorderRadius,
    Color,
    Dimension,
    FlexDirection,
    Opacity,
    Percentages,
    Spacing,
    Thickness,
  } from '@constants/common';
  import { StyleSheet } from 'react-native';
  
  export const styles = StyleSheet.create({
    modelContainer: {
      flex: Dimension.xxxxSmall2,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    subContainer: {
      width: Percentages.percent95,
      backgroundColor: Color.black,
      borderRadius: BorderRadius.medium4,
      shadowColor: Color.black,
      shadowOffset: {
        width: Dimension.xxxxSmall1,
        height: Spacing.small1,
      },
      shadowOpacity: Opacity.opacity6,
      shadowRadius: BorderRadius.small2,
      elevation: Thickness.large1,
      padding: Spacing.large2,
      height: 450,
      alignItems: Alignment.center
    },
    title: {
      textAlign: Alignment.center
    },
    linkContainer: {
      width: Percentages.percent95,
      backgroundColor: Color.black,
      borderRadius: BorderRadius.medium4,
      shadowColor: Color.black,
      shadowOffset: {
        width: Dimension.xxxxSmall1,
        height: Spacing.small1,
      },
      shadowOpacity: Opacity.opacity6,
      shadowRadius: BorderRadius.small2,
      elevation: Thickness.large1,
      paddingHorizontal: Spacing.large2,
      paddingVertical: Spacing.large3,
      marginTop: Spacing.medium4
    },
    imgTextContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      flex: 1,
    },
    buttonContainer: {
      width: Percentages.percent95,
      marginVertical: Spacing.medium4,
    },
  });
  