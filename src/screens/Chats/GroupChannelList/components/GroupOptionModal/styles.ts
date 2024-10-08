import { Alignment, BorderRadius, Color, Dimension, FlexDirection, Fonts, FontSizes, Percentages, Spacing } from "@constants/common";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    overlay: {
        flex: Dimension.xxxxSmall2,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: Alignment.center
    },
    bottomSheet: {
        backgroundColor: Color.chineseBlack,
        borderRadius: BorderRadius.large2,
        padding: Spacing.large3,
        width: Percentages.percent80,
        alignSelf: Alignment.center
    },
    leaveChanneltext: {
        color: Color.white,
        fontFamily: Fonts.workSansMedium,
        fontSize: FontSizes.fontMedium1,
        marginLeft: Spacing.large2
    },
    channelHeader: {
        color: Color.white,
        fontFamily: Fonts.workSansMedium,
        fontSize: FontSizes.fontLarge6
    },
    spaceBetweenView: {
        flexDirection: FlexDirection.row,
        alignItems: Alignment.center,
        justifyContent: Alignment.space_between
    },
    notificationText: {
        color: Color.white,
        fontFamily: Fonts.workSansMedium,
        fontSize: FontSizes.fontMedium1
    }
})
export default styles;