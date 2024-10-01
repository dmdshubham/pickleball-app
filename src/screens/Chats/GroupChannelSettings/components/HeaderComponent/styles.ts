import { Alignment, Color, FlexDirection, Fonts, FontSizes, Spacing } from "@constants/common";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: FlexDirection.row,
        alignItems: Alignment.center,
        justifyContent: Alignment.space_between,
        paddingHorizontal: Spacing.medium4,
        paddingVertical: Spacing.medium2,
        backgroundColor: Color.greyDark
    },
    rowCenter: {
        flexDirection: FlexDirection.row,
        alignItems: Alignment.center
    },
    title: {
        fontFamily: Fonts.workSansMedium,
        fontSize: FontSizes.fontMedium3,
        color: Color.white,
        marginLeft: Spacing.large2
    },
    editText: {
        fontFamily: Fonts.workSansMedium,
        fontSize: FontSizes.fontMedium1,
        color: Color.arcticLime,
    },
})
export default styles;