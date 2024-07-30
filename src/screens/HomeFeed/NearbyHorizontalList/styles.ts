import { StyleSheet } from "react-native";
import { Color, Spacing, BorderRadius, Thickness, FlexDirection, Alignment, windowHeight, windowWidth } from "@constants/common";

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
        flex: Spacing.xSmall1,
        borderTopRightRadius: BorderRadius.small4,
        borderBottomRightRadius: BorderRadius.small4,
        padding: Spacing.medium1
    },
    listContainer: {
        marginTop: Spacing.medium1
    },
    locationView: {
        flexDirection: FlexDirection.row,
        alignItems: Alignment.center,
        marginBottom: Spacing.medium1
    },
    flatlistStyle: {
        gap: Spacing.medium1
    },
    address: { 
        marginVertical: Spacing.medium1, 
        marginLeft: Spacing.small3 
    },
    title: { 
        marginTop: Spacing.medium1 
    }
});