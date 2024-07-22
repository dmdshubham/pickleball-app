import { StyleSheet } from "react-native";
import { Color, Spacing, BorderRadius, FlexDirection, Alignment, windowHeight } from "@constants/common";

export const styles = StyleSheet.create({
    squareView: {
        height: windowHeight * 0.18,
        flex: Spacing.xSmall1,
        backgroundColor: Color.greyDark,
        padding: Spacing.medium4,
        borderRadius: BorderRadius.medium4,
        margin: Spacing.medium1
    },
    squareOuterView: {
        flexDirection: FlexDirection.row
    },
    imageView: {
        flexDirection: FlexDirection.row,
        justifyContent: Alignment.space_between
    }
});