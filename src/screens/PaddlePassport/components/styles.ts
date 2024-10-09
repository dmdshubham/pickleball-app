import {
    Alignment,
    BorderRadius,
    BorderWidth,
    Color,
    Dimension,
    FlexDirection,
    Height,
    Opacity,
    Percentages,
    Position,
    Spacing,
    Thickness,
  } from '@constants/common';
  import { StyleSheet } from 'react-native';
  
  export const styles = StyleSheet.create({
    modelContainer: {
      flex: Dimension.xxxxSmall2,
      justifyContent: Alignment.flex_end,
      alignItems: Alignment.center,
      marginBottom: Height.height80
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
      height: Height.height400,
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
      flex: Dimension.xxxxSmall2,
    },
    buttonContainer: {
      width: Percentages.percent95,
      marginVertical: Spacing.medium4,
    },
    newsContainer: {
      borderRadius: BorderRadius.medium4,
      marginHorizontal: Spacing.medium4,
      marginVertical: Spacing.medium4,
      paddingHorizontal: Spacing.large2,
      paddingVertical: Spacing.medium3,
      backgroundColor: Color.greyDark,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
    },
    newsTextContainer: {
      flex: Dimension.xxxxSmall2,
    },
    leftMargin: {
      paddingLeft: Spacing.medium4
    },
    openPassport: {
      color: Color.arcticLime,
      marginTop: Spacing.small3,
    },
    whiteCircle: {
      height: Height.height40,
      width: Height.height40,
      backgroundColor: Color.white,
      borderRadius: BorderRadius.large5,
      borderWidth: BorderWidth.small1,
      borderColor: Color.white,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
    userImageUrl: {
      height: Spacing.xxLarge2,
      width: Spacing.xxLarge2,
      borderRadius: Spacing.xxLarge2 / 2,
    },
    overlapView: {
      flexDirection: FlexDirection.row,
      width: Dimension.xLarge3
    },
    overlapPaddle: {
      position: Position.absolute,
      marginLeft: Spacing.large3
    }
  });
  