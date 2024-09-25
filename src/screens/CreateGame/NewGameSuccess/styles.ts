import { Alignment, BorderRadius, Color, FlexDirection, Fonts, FontSizes, Percentages, Position, Spacing } from "@constants/common";
import { isiOS } from "@constants/platform";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    modalView: {
        width: Percentages.percent85,
        backgroundColor: Color.black,
        position: Position.absolute,
        alignSelf: Alignment.center,
        // top: 180,
        top: Percentages.percent20,
        paddingVertical: Spacing.large3,
        paddingHorizontal: Spacing.large2,
        borderRadius: Spacing.medium4
    },
    btnLogin: {
        flexDirection: FlexDirection.row,
        justifyContent: Alignment.space_between,
        marginVertical: Spacing.medium4
    },
    spacing16: {
        marginRight: Spacing.medium4
    },
    spacingBtns: {
        marginTop: Spacing.medium4,
        marginBottom: Spacing.xxSmall
    },
    subHeading: {
        fontFamily: Fonts.workSansMedium,
        fontSize: FontSizes.fontMedium5,
        color: Color.white,
        lineHeight: Spacing.large3,
        marginTop: Spacing.medium3,
    },
    dateText: {
        fontFamily: Fonts.sfProRegular,
        fontSize: FontSizes.fontMedium1,
        color: Color.white,
        lineHeight: Spacing.large3
    },
    gameInfoText: {
        fontFamily: Fonts.sfProRegular,
        fontSize: FontSizes.fontSmall2,
        color: Color.white,
        lineHeight: Spacing.large2,
        marginTop: Spacing.small4,
    },
    secondModalView: {
        width: Percentages.percent85,
        backgroundColor: Color.black,
        position: Position.absolute,
        alignSelf: Alignment.center,
        bottom: isiOS ? Percentages.percent15 : Percentages.percent20,
        paddingVertical: Spacing.large3,
        paddingHorizontal: Spacing.large2,
        borderRadius: Spacing.medium4
    },
    inviteLinkText: {
        fontFamily: Fonts.workSansMedium,
        fontSize: FontSizes.fontMedium1,
        color: Color.white,
        lineHeight: Spacing.large3,
    },
    iconButton: {
        padding: Spacing.small4,
        backgroundColor: Color.arcticLime,
        borderRadius: BorderRadius.large50,
    },
})