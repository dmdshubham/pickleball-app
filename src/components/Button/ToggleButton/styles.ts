import { BorderRadius, Position, Spacing } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    toggleButton: {
        position: Position.absolute,
        right: Spacing.large2,
        bottom: 120,
        borderRadius: BorderRadius.large2,
        width: 130,
      }
})