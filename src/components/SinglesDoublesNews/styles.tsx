import { StyleSheet } from "react-native";
import { Color, Fonts, Spacing, BorderRadius, FontSizes, Thickness, FlexDirection, Alignment, windowHeight, windowWidth, Dimension } from "@constants/common";

export const styles = StyleSheet.create({
    listMainView: {
        borderRadius: BorderRadius.medium4,
        marginHorizontal: Spacing.medium4,
        marginTop: Spacing.medium4

    },
    listImgView: {
        height: windowHeight * 0.06,
        borderTopLeftRadius: BorderRadius.medium4,
        borderTopRightRadius: BorderRadius.medium4,
        backgroundColor: '#89CFF0',
        padding: Spacing.medium4,
        flexDirection: 'row',
        justifyContent: Alignment.space_between
    },
    listTextView: {
        backgroundColor: Color.greyDark,
        flex: 1,
        borderBottomRightRadius: BorderRadius.medium4,
        borderBottomLeftRadius: BorderRadius.medium4,
        padding: Spacing.large1,
        fontWeight: 500
    },
    dateText: {
        marginTop: 7
    },
    addressText: {
        fontSize: 12,
        marginLeft: Spacing.small2
    },
    listAddressText: {
        color: Color.white,
        fontFamily: Fonts.sfPro,
        fontSize: FontSizes.fontSmall2,
        marginVertical: Spacing.medium1,
        marginLeft: Spacing.small3
    },
    listContainer: {
        marginTop: Spacing.medium1,
        flex: Spacing.xSmall1
    },
    locationView: {
        flexDirection: FlexDirection.row,
        alignItems: Alignment.center,
        marginBottom: Spacing.medium1
    },
    singlesBatImg: {
        height: 30,
        width: 30,
        borderRadius: 15,
        backgroundColor: 'black',
        alignItems: Alignment.center,
        justifyContent: Alignment.center,
        marginTop: -3
    },
    pinkHeartView: {
        flexDirection: 'row',
        alignItems: Alignment.center,
        marginTop: Spacing.medium1
    },
    buttonsView: {
        flexDirection: 'row',
        justifyContent: Alignment.space_around,
        marginTop: Spacing.medium4
    }
});