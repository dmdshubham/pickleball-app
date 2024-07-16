import { StyleSheet } from "react-native";
import { Spacing, Alignment, Fonts, FontSizes, FontWeight, Color } from '../../../../constants/common';

export const styles = StyleSheet.create({
    container: {
      flexGrow: Spacing.xSmall1,
      padding: Spacing.large3,
      justifyContent: Alignment.flex_end,
    },
    footer: {
      marginTop: Spacing.large3,
      alignItems: Alignment.center,
    },
    spaceStyle: {
      marginTop: Spacing.large3,
      marginBottom: 0
    },
    contentSpace: {
      marginTop: Spacing.small4,
      marginBottom: 0
    },
    doThisLater: {
      fontFamily: Fonts.workSans,
      fontSize: FontSizes.fontMedium3,
      fontWeight: FontWeight.medium,
      color: Color.arcticLime
    },
   
  });