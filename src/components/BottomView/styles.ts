import { BorderRadius, Color, Percentages, Position, Spacing } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
      position: Position.absolute,
      bottom: Spacing.xxSmall,
      width: Percentages.hundred,
      paddingHorizontal: Spacing.large3,
      backgroundColor: Color.black,
      borderTopLeftRadius: BorderRadius.large4,
      borderTopRightRadius: BorderRadius.large4,
    },
  });