import { StyleSheet } from "react-native";
import { Color, Fonts, Spacing, BorderRadius,FontSizes, Thickness, FlexDirection, Alignment, windowHeight, windowWidth, Dimension } from "@constants/common";

export const styles = StyleSheet.create({
    listMainView: {
        // height: windowHeight * 0.17,
        borderRadius: BorderRadius.small4,
        // flexDirection: FlexDirection.row,
        marginHorizontal: 15,
       
    },
    listImgView: {
        height: windowHeight * 0.06,
        borderTopLeftRadius: BorderRadius.small4,
        borderTopRightRadius: BorderRadius.small4,
         backgroundColor:'blue',
         padding:14
    },
    listTextView: {
        backgroundColor: Color.greyDark,
        flex: 1,
        borderTopRightRadius: BorderRadius.small4,
        borderBottomRightRadius: BorderRadius.small4,
        padding: Spacing.large1,
        fontWeight: 500
    },
    dateText: {
        color: Color.white,
        fontFamily: Fonts.sfPro,
        fontSize: 15,
        marginTop: 10
    },
    listTitleText: {
        color: Color.white,
        fontFamily: Fonts.workSans,
        fontSize: 20,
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