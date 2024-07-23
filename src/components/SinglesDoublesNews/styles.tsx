import { StyleSheet } from "react-native";
import { Color, Spacing, BorderRadius, FontSizes, FlexDirection, Alignment, windowHeight, Dimension } from "@constants/common";

export const styles = StyleSheet.create({
    listMainView: {
        borderRadius: BorderRadius.medium4,
        marginHorizontal: Spacing.medium4,
        marginTop: Spacing.medium4

    },
    listImgView: {
        borderTopLeftRadius: BorderRadius.medium4,
        borderTopRightRadius: BorderRadius.medium4,
        backgroundColor: Color.skyBlue,
        padding: Spacing.medium4,
        flexDirection: FlexDirection.row,
        justifyContent: Alignment.space_between
    },
    listTextView: {
        backgroundColor: Color.greyDark,
        flex:  Spacing.xSmall1,
        borderBottomRightRadius: BorderRadius.medium4,
        borderBottomLeftRadius: BorderRadius.medium4,
        padding: Spacing.large1,
    },
    dateText: {
        marginTop: Spacing.small4
    },
    addressText: {
        fontSize: FontSizes.fontSmall2,
        marginLeft: Spacing.small2
    },
    listContainer: {
        marginTop: Spacing.medium1,
        flex: Spacing.xSmall1,
        marginBottom: Dimension.xLarge4
    },
    singlesBatImg: {
        height: windowHeight * 0.04,
        width: windowHeight * 0.04,
        borderRadius: windowHeight * 0.02,
        backgroundColor: Color.black,
        alignItems: Alignment.center,
        justifyContent: Alignment.center,
    },
    pinkHeartView: {
        flexDirection: FlexDirection.row,
        alignItems: Alignment.center,
        marginTop: Spacing.medium1
    },
    buttonsView: {
        flexDirection: FlexDirection.row,
        justifyContent: Alignment.space_around,
        marginTop: Spacing.medium4
    }
});