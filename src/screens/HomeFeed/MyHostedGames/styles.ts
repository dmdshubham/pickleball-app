import { Spacing } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
      flex: Spacing.xSmall1,
      paddingBottom: Spacing.small4
    },
    contentContainer: {
      paddingHorizontal: Spacing.medium4,
      gap: Spacing.medium2,
    },
  });