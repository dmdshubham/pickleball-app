import { Alignment, BorderRadius, BorderWidth, Color, FlexDirection, Spacing } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
    },
    linkContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      borderBottomWidth: BorderWidth.small1,
      borderColor: Color.dimGray,
      paddingBottom: Spacing.small4,
      marginTop: Spacing.small3
    },
    rowCenter: {
        flexDirection: FlexDirection.row,
        alignItems: Alignment.center
    },
    linkText: {
        marginLeft: Spacing.medium1,
    },
    iconButton: {
      padding: Spacing.small4,
      backgroundColor: Color.arcticLime,
      borderRadius: BorderRadius.large50,
    },
  });