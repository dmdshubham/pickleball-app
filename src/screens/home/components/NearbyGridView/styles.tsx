import { StyleSheet } from "react-native";
import { Color, Fonts, Spacing, BorderRadius,FontSizes, Thickness, FlexDirection, Alignment, windowHeight, windowWidth, Dimension } from "@constants/common";

export const styles = StyleSheet.create({
    squareView: {
        height: windowHeight * 0.18,
        flex: 1,
        backgroundColor: Color.greyDark,
        padding: Spacing.medium4,
        borderRadius: BorderRadius.medium4,
        margin: Spacing.medium1
    },
    squareOuterView: {
        flexDirection: FlexDirection.row
    },
    squareText: {
        color: Color.white,
        fontFamily: Fonts.sfPro,
        fontSize: Dimension.medium3
    },
    gamesText: {
        color: Color.white,
        fontFamily: Fonts.workSans,
        fontSize: FontSizes.fontMedium3
    },
    imageView: {
        flexDirection: FlexDirection.row,
        justifyContent: Alignment.space_between
    }
});