import { StyleSheet } from "react-native";
import { Color, Spacing, FontWeight, BorderRadius, FlexDirection, windowHeight, windowWidth } from "@constants/common";

export const styles = StyleSheet.create({
    listMainView: {
        height: windowHeight * 0.17,
        borderRadius: BorderRadius.medium4,
        flexDirection: FlexDirection.row,
        marginHorizontal: Spacing.medium3
    },
    listImgView: {
        backgroundColor: Color.black,
        width: windowWidth * 0.3,
        height: windowHeight * 0.17,
        borderTopLeftRadius: BorderRadius.medium4,
        borderBottomLeftRadius: BorderRadius.medium4
    },
    listTextView: {
        backgroundColor: Color.greyDark,
        flex: Spacing.xSmall1,
        borderTopRightRadius: BorderRadius.medium4,
        borderBottomRightRadius: BorderRadius.medium4,
        padding: Spacing.large1,
        fontWeight: FontWeight.medium
    },
    dateText: {
        marginTop: Spacing.medium1
    },
    listContainer: {
        marginTop: Spacing.medium1
    },
});