import { Alignment, BorderRadius, BorderWidth, Color, Dimension, Fonts, FontSizes, IconSize, Percentages, Position, ResizeMode, Spacing, windowHeight } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        alignItems: Alignment.center,
        justifyContent: Alignment.center,
        flex: Dimension.xxxxSmall2,
    },
    circle: {
        width: 100,
        height: 100,
        borderRadius: windowHeight / 2,
        borderWidth: BorderWidth.small1,
        borderColor: Color.white,
        position: Position.relative,
    },
    icon: {
        position: Position.absolute,
        top: Spacing.small3,
        right: -5,
        backgroundColor: Color.arcticLime,
        borderRadius: BorderRadius.medium4,
        shadowColor: Color.black,
        shadowOffset: {
            width: Dimension.xxxxSmall1,
            height: Spacing.small1,
        },
        padding: Spacing.small4,
        height: IconSize.large4,
        width: IconSize.large4,
        alignItems: Alignment.center,
        justifyContent: Alignment.center
    },
    ratingContainer: {
        position: Position.absolute,
        backgroundColor: Color.arcticLime,
        bottom: -10,
        left: '50%',
        transform: [{ translateX: -15 }],
        borderRadius: BorderRadius.medium1,
        paddingHorizontal: Spacing.small3,
        paddingVertical: Spacing.small1,
    },
    ratingText: {
        fontSize: FontSizes.fontSmall2,
        fontFamily: Fonts.workSansRegular,
        color: Color.black,
    },
    image: {
        width: Percentages.hundred,
        height: Percentages.hundred,
        resizeMode: ResizeMode.conver,
        borderRadius: BorderRadius.large50
    },
});