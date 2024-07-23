import { StyleSheet } from "react-native";
import { Color, Spacing, BorderRadius, Alignment, windowHeight, windowWidth } from "@constants/common";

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
    signupBoxView: {
        height: windowHeight * 0.13,
        backgroundColor: Color.greyDark,
        padding: Spacing.medium1,
        borderRadius: BorderRadius.medium4,
        marginHorizontal: Spacing.medium2,
        marginTop:  Spacing.large2
    },
    textStyle: {
        marginBottom: Spacing.medium3
    }
});