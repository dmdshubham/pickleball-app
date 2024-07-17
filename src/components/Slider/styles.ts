import { Alignment, BorderRadius, Color, Dimension, Position, Spacing } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        height: Dimension.medium1,
        justifyContent: Alignment.center,
        alignItems: Alignment.center,
    },
    track: {
        height: Dimension.xxxSmall3,
        backgroundColor: Color.arcticLime,
        borderRadius: BorderRadius.small2,
        position: Position.absolute,
    },
    thumb: {
        width: Dimension.medium1,
        height: Dimension.medium1,
        borderRadius: BorderRadius.large2,
        backgroundColor: Color.arcticLime,
        position: Position.absolute,
        top: Spacing.xxSmall,
    },
});