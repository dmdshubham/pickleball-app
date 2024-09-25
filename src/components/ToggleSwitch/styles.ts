import { Alignment, BorderRadius, Dimension, Spacing } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  toggleView:{
    height: Dimension.xxSmall3,
    width: Dimension.xSmall4,
    borderRadius: BorderRadius.medium2,
    justifyContent: Alignment.center,
    paddingHorizontal: Spacing.small1
  }
});