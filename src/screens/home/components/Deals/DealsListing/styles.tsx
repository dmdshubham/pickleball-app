import { StyleSheet } from "react-native";
import { Color, Spacing, FontWeight, BorderRadius, FlexDirection, windowHeight, windowWidth, Percentages } from "@constants/common";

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
        marginTop: Spacing.medium1,  height: "100%"
    },
    flatlistStyle: {
        gap: 20, marginBottom:100
    },
    purchaseCardMainView: {
        borderRadius: BorderRadius.medium4,
        marginHorizontal: Spacing.medium3,
        backgroundColor: Color.greyDark,
        flexDirection: 'row',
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
    discountView:{
        backgroundColor:"#FF4B95",
        borderRadius: 20,
        width:'66%',
        paddingHorizontal:15,
        paddingVertical: 4,
        alignItems:'center'
    }
});