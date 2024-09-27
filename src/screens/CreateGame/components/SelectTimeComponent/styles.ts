import { Alignment, BorderWidth, Color, FlexDirection, Fonts, FontSizes, Percentages, Spacing } from "@constants/common";
import { isAndroid, isiOS } from "@constants/platform";
import { StyleSheet, TextStyle, ViewStyle } from "react-native";

export const styles = StyleSheet.create({
    row: {
        flexDirection: FlexDirection.row,
        justifyContent: Alignment.space_between,
        marginTop: Spacing.small4,
    },
    selectSubView: {
        borderBottomWidth: 1,
        borderColor: Color.dimGray
    },
    iconContainer: {
        paddingTop: isAndroid ? Spacing.medium4 : Spacing.xLarge4,
    },
    subContainer: {
        flexDirection: FlexDirection.column,
        justifyContent: Alignment.center,
        alignSelf: Alignment.stretch,
        width: Percentages.percent50
    },
    timeTextStyle: {
        color: Color.white,
        paddingBottom: isiOS ? 5 : 0,
        fontFamily: Fonts.workSansMedium,
        fontSize: Spacing.large2
    },
})

const baseViewStyle: ViewStyle = {
    paddingVertical: Spacing.xLarge1,
    borderBottomWidth: BorderWidth.small1,
    borderBottomColor: Color.gray,
    paddingRight: Spacing.xxxLarge3,
};

const baseTextStyle: TextStyle = {
    fontSize: FontSizes.fontLarge2,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
};

export const pickerSelectStyles = StyleSheet.create({
    inputIOS: {
        ...baseViewStyle,
        ...baseTextStyle,
    },
    inputAndroid: {
        ...baseViewStyle,
        ...baseTextStyle,
    },
    placeholder: { color: Color.cadetGrey },
});