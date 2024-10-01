import { BorderRadius, BorderWidth, Color, Fonts, FontSizes, Spacing } from "@constants/common";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    infoContainer: {
        paddingTop: Spacing.large3,
        backgroundColor: Color.chineseBlack
    },
    groupImage: {
        width: Spacing.xxxxLarge3,
        height: Spacing.xxxxLarge3,
        borderRadius: BorderRadius.large50,
        marginBottom: Spacing.large3,
        borderWidth: BorderWidth.extraSmall1,
        borderColor: Color.white
    },
    groupName: {
        fontSize: FontSizes.fontMedium3,
        fontFamily: Fonts.workSansMedium,
        color: Color.white,
        marginBottom: Spacing.small2,
    },
    groupDetails: {
        fontFamily: Fonts.sfProRegular,
        fontSize: FontSizes.fontSmall2,
        color: Color.white,
        marginBottom: Spacing.small4,
    },
    groupDescription: {
        fontFamily: Fonts.sfProRegular,
        fontSize: FontSizes.fontSmall4,
        color: Color.white
    },
})
export default styles;