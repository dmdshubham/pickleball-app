import { StyleSheet } from "react-native";
import { Alignment, Color, FlexDirection, Percentages, Spacing } from "../../../../../constants/common";

const HeightWidth = {
    profilePic: 216,
    editIcon: 40
};

export const styles = StyleSheet.create({
    container: {
        flexGrow: Spacing.xSmall1,
        padding: Spacing.large3,
        backgroundColor: Color.black,
    },
    footer: {
        marginTop: Spacing.large3,
        alignItems: Alignment.center
    },
    width90: {
        width: Percentages.percent90,
        marginBottom: Spacing.small2
    },
    profileView: {
        alignSelf: Alignment.center,
        height: HeightWidth.profilePic,
        width: HeightWidth.profilePic,
        borderRadius: HeightWidth.profilePic / 2,
        backgroundColor: Color.white
    },
    marginTop48: {
        marginTop: Spacing.xxxLarge3
    },
    profileEdit: {
        bottom: Percentages.percent20,
        left: Percentages.percent65,
        justifyContent: Alignment.center,
        alignItems: Alignment.center,
        backgroundColor: Color.arcticLime,
        width: HeightWidth.editIcon,
        height: HeightWidth.editIcon,
        borderRadius: HeightWidth.editIcon / 2
    },
    imageStyle: {
        height: HeightWidth.profilePic,
        width: HeightWidth.profilePic,
        borderRadius: HeightWidth.profilePic / 2
    },
    centeredView: {
        flex: 1,
        justifyContent: Alignment.flex_end,
        alignItems: Alignment.center,
        opacity: 0.85,
        backgroundColor: Color.dimGray,
    },
    modalView: {
        width: Percentages.hundred,
        backgroundColor: Color.black,
        borderTopStartRadius: Spacing.large3,
        borderTopEndRadius: Spacing.large3,
        padding: Spacing.large3,
        shadowColor: Color.black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    btnLogin: {
        flexDirection: FlexDirection.row,
        justifyContent: Alignment.space_between,
        marginVertical: Spacing.medium3
    },
    spacing16: {
        marginRight: Spacing.medium4
    },
    uploadImages: {
        flexDirection: FlexDirection.row,
        justifyContent: Alignment.space_between,
    },
    width70: {
        width: Percentages.percent70
    },
    paddingLeft50: {
        paddingLeft: Spacing.xxxLarge4
    }
});