import { Alignment, Color, Dimension, FlexDirection, Fonts, FontSizes, Spacing, windowHeight } from "@constants/common";
import { StyleSheet } from "react-native";

export const HeightWidth = {
    profilePic: Spacing.spacing216,
};

const styles = StyleSheet.create({
    safeAreaStyle: {
        flex: Dimension.xxxxSmall2,
        backgroundColor: Color.chineseBlack
    },
    title: {
        fontFamily: Fonts.workSansMedium,
        fontSize: FontSizes.fontMedium3,
        color: Color.white,
        marginLeft: Spacing.large2
    },
    editText: {
        fontFamily: Fonts.workSansMedium,
        fontSize: FontSizes.fontMedium1,
        color: Color.arcticLime,
    },
    bottomsheetView: {
        height: windowHeight / 5,
        padding: Spacing.large1
    },
    editTitle: {
        fontFamily: Fonts.workSansMedium,
        fontSize: FontSizes.fontLarge2,
        color: Color.white
    },
    editSubText: {
        fontFamily: Fonts.workSansMedium,
        fontSize: FontSizes.fontMedium1,
        color: Color.white,
        marginLeft: Spacing.medium4
    },
    btnLogin: {
        marginTop: Spacing.large2,
        flexDirection: FlexDirection.row,
        justifyContent: Alignment.space_between
    },
    spacing16: {
        marginRight: Spacing.medium4
    },
    editOptioView: {
        paddingVertical: Spacing.medium1,
        marginTop: Spacing.large2,
        flexDirection: FlexDirection.row,
        alignItems: Alignment.center
    },
    editPhotoView: {
        marginTop: Spacing.medium1,
        flexDirection: FlexDirection.row,
        alignItems: Alignment.center
    }
});

export default styles;