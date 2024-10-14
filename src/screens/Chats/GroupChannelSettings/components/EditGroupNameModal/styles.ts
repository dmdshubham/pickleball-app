import { Alignment, BorderRadius, BorderWidth, Color, Dimension, FlexDirection, Fonts, FontSizes, Percentages, Spacing } from "@constants/common";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    overlay: {
        flex: Dimension.xxxxSmall2,
        backgroundColor: Color.transparentLightBlack,
        justifyContent: Alignment.center
    },
    bottomSheet: {
        backgroundColor: Color.chineseBlack,
        borderRadius: BorderRadius.large2,
        padding: Spacing.large3,
        width: Percentages.percent80,
        alignSelf: Alignment.center
    },
    channelHeader: {
        color: Color.white,
        fontFamily: Fonts.workSansMedium,
        fontSize: FontSizes.fontLarge6
    },
    spaceBetweenView: {
        flexDirection: FlexDirection.row,
        alignItems: Alignment.center,
        justifyContent: Alignment.space_between,
        marginTop: Spacing.large2
    },
    btnLogin: {
        marginTop: Spacing.medium4,
        flexDirection: FlexDirection.row,
        justifyContent: Alignment.space_between
    },
    spacing16: {
        marginRight: Spacing.medium4
    },
    inputStyle: {
        fontFamily: Fonts.sfProRegular,
        fontSize: FontSizes.fontSmall4,
        color: Color.white,
        borderBottomColor: Color.dimGray,
        borderBottomWidth: BorderWidth.small1,
        flex: Spacing.xSmall1,
        paddingVertical: Spacing.medium1
    }
})
export default styles;