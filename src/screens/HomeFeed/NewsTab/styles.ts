import { StyleSheet } from "react-native";
import { Spacing, BorderRadius, Alignment, windowWidth } from "@constants/common";

export const styles = StyleSheet.create({
    container: {
        marginTop: Spacing.large2
    },
    adImg: {
        alignSelf: Alignment.center,
        width: windowWidth * 0.92,
        marginTop: Spacing.large2,
        borderRadius: BorderRadius.small4
    },
});