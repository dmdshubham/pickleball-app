import { Alignment, BorderRadius, Color, Dimension, FlexDirection, Fonts, FontSizes, Percentages, Spacing, Thickness } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    modelContainer: {
        flex: Dimension.xxxxSmall2,
        justifyContent: Alignment.center,
        alignItems: Alignment.center,
        margin: Spacing.large2,
    },
    subContainer: {
        width: Percentages.percent95,
        backgroundColor: Color.black,
        borderRadius: BorderRadius.medium4,
        shadowColor: Color.black,
        shadowOffset: {
            width: Dimension.xxxxSmall1,
            height: Spacing.small1,
        },
        shadowOpacity: 0.6,
        shadowRadius: BorderRadius.small2,
        elevation: Thickness.large1,
        padding: Spacing.large2,
        height: 450,
        marginTop: '50%'
    },
    scoreContainer: { 
        backgroundColor: Color.greyDark, 
        marginVertical: Spacing.large2, 
        borderRadius: Spacing.large2, 
        height: 100, 
        justifyContent: Alignment.center, 
        alignItems: Alignment.center
    },
    scoreText: {
        marginVertical: Spacing.small2, 
        fontSize: FontSizes.fontLarge1,
        fontFamily: Fonts.workSansMedium
    },
    timeText: {
        marginVertical: Spacing.small2, 
        fontSize: FontSizes.fontSmall4,
        fontFamily: Fonts.workSansMedium
    },
    imgTextContainer: { 
        flexDirection: FlexDirection.row, 
        justifyContent: Alignment.space_between, 
        flex: 1 
    },
   
});