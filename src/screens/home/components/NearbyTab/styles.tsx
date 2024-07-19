import { StyleSheet } from "react-native";
import { Color, Fonts } from "@constants/common";

export const styles = StyleSheet.create({
    squareView: {
        height: 151,
        flex: 1,
        backgroundColor: "#2C2934",
        padding: 16,
        borderRadius: 16,
        margin: 10
    },
    squareOuterView: {
        flexDirection: 'row'
    },
    squareText: {
        color: Color.white,
        fontFamily: Fonts.sfPro,
        fontSize: 48
    },
    listMainView: {
        height: 174,
        width: 312,
        borderWidth: 1,
        borderColor: '#D9F518',
        borderRadius: 8,
        flexDirection: 'row'
    },
    listImgView: {
        backgroundColor: Color.black,
        width: 130,
        borderTopLeftRadius: 8,
        borderBottomLeftRadius: 8
    },
    listTextView: {
        backgroundColor: '#2C2934',
        flex: 1,
        borderTopRightRadius: 8,
        borderBottomRightRadius: 8,
        padding: 10
    },
    gamesText: {
        color: Color.white,
        fontFamily: Fonts.workSans,
        fontSize: 18
    },
    dateText: {
        color: Color.white,
        fontFamily: Fonts.sfPro,
        fontSize: 12
    },
    listTitleText: {
        color: Color.white,
        fontFamily: Fonts.sfPro,
        fontSize: 18,
        marginTop: 10
    },
    listAddressText: {
        color: Color.white,
        fontFamily: Fonts.sfPro,
        fontSize: 12,
        marginVertical: 10,
        marginLeft: 5
    },
    listContainer: {
        marginTop: 10
    },
    imageView: {
        flexDirection: "row",
        justifyContent: 'space-between'
    },
    locationView: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10
    }

});