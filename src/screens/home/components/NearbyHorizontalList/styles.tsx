import { StyleSheet } from "react-native";
import { Color, Fonts, Spacing, BorderRadius,FontSizes, Thickness, FlexDirection, Alignment, windowHeight, windowWidth, Dimension } from "@constants/common";

export const styles = StyleSheet.create({
    listMainView: {
        height: windowHeight * 0.2,
        width: windowWidth * 0.8,
        borderWidth: Thickness.small1,
        borderColor: Color.arcticLime,
        borderRadius: BorderRadius.small4,
        flexDirection: FlexDirection.row
    },
    listImgView: {
        backgroundColor: Color.black,
        width: windowWidth * 0.3,
        borderTopLeftRadius: BorderRadius.small4,
        borderBottomLeftRadius: BorderRadius.small4
    },
    listTextView: {
        backgroundColor: Color.greyDark,
        flex: 1,
        borderTopRightRadius: BorderRadius.small4,
        borderBottomRightRadius: BorderRadius.small4,
        padding: Spacing.medium1
    },
    dateText: {
        color: Color.white,
        fontFamily: Fonts.sfPro,
        fontSize: FontSizes.fontSmall2
    },
    listTitleText: {
        color: Color.white,
        fontFamily: Fonts.sfPro,
        fontSize: FontSizes.fontMedium3,
        marginTop: Spacing.medium1
    },
    listAddressText: {
        color: Color.white,
        fontFamily: Fonts.sfPro,
        fontSize: FontSizes.fontSmall2,
        marginVertical: Spacing.medium1,
        marginLeft: Spacing.small3
    },
    listContainer: {
        marginTop: Spacing.medium1
    },
    locationView: {
        flexDirection: FlexDirection.row,
        alignItems: Alignment.center,
        marginBottom: Spacing.medium1
    }
});