import { StyleSheet } from "react-native";
import { Color, Spacing, BorderRadius, FlexDirection, windowHeight, windowWidth, Percentages, Alignment, Position } from "@constants/common";

export const styles = StyleSheet.create({
    listMainView: {
        borderRadius: BorderRadius.medium4,
        marginHorizontal: Spacing.medium3,
        backgroundColor: Color.greyDark,
    },
    listImgView: {
        backgroundColor: Color.black,
        width: Percentages.hundred,
        height: windowHeight * 0.17,
        borderTopLeftRadius: BorderRadius.medium4,
        borderTopRightRadius: BorderRadius.medium4
    },
    listTextView: {
        padding: Spacing.large1,
    },
    dateText: {
        marginTop: Spacing.medium1
    },
    listContainer: {
        marginTop: Spacing.medium1,
        flex: Spacing.xSmall1,
        marginBottom: Spacing.xxxxLarge2,
    },
    flatlistStyle: {
        gap: Spacing.large2,
    },
    purchaseCardMainView: {
        borderRadius: BorderRadius.medium4,
        marginHorizontal: Spacing.medium3,
        backgroundColor: Color.greyDark,
        flexDirection: FlexDirection.row,
        marginTop: Spacing.large2,
    },
    purchaseCardImgView: {
        backgroundColor: Color.white,
        width: windowWidth * 0.3,
        borderTopLeftRadius: BorderRadius.small4,
        borderBottomLeftRadius: BorderRadius.small4
    },
    purchaseCardTextView: {
        backgroundColor: Color.greyDark,
        flex: Spacing.xSmall1,
        borderTopRightRadius: BorderRadius.small4,
        borderBottomRightRadius: BorderRadius.small4,
        padding: Spacing.large1
    },
    discountView: {
        backgroundColor: Color.pink,
        borderRadius: BorderRadius.large2,
        paddingHorizontal: Spacing.medium3,
        paddingVertical: Spacing.small2,
        alignSelf: Alignment.flex_start,
        alignItems: Alignment.center
    },
    yellowBoxView: {
        width: Spacing.xxLarge3,
        borderRadius: BorderRadius.medium4,
        backgroundColor: Color.arcticLime,
        position: Position.absolute,
        paddingVertical: Spacing.small2,
        alignSelf: Alignment.flex_end,
        alignItems: Alignment.center,
        right: Spacing.medium1,
        top: Spacing.medium1,
    },
    discountText: {
        color: Color.black
    },
    purchaseAmount: {
        color: Color.arcticLime,
        marginTop: Spacing.medium1
    },
    purchaseItemName: {
        marginTop: Spacing.medium1
    }
});