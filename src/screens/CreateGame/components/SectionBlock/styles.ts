import { Color, FlexDirection, FontSizes, FontWeight, Spacing } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    sectionBlockTitle: {
        paddingTop: Spacing.large1,
        paddingBottom: Spacing.small2,
    },
    sectionBlockTitleText: {
        color: Color.white,
        fontWeight: FontWeight.medium,
        fontSize: FontSizes.fontMedium1,
        lineHeight: Spacing.large3,
    },
    sectionBlockContent: {
        flexDirection: FlexDirection.row,
        flexWrap: 'wrap',
    },
    optionWrapper: {
        borderRadius: Spacing.large3,
        borderWidth: 1,
        paddingHorizontal: Spacing.large2,
        paddingVertical: Spacing.small3,
        marginHorizontal: Spacing.small1,
        marginVertical: Spacing.small4,
    },
    optionText: {
        color: Color.white,
        fontWeight: FontWeight.medium,
        fontSize: FontSizes.fontLarge2,
    },
})