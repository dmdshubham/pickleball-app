import { Color, Dimension, Percentages, Spacing, windowHeight } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        backgroundColor: Color.black,
        flex: Spacing.xSmall1,
        paddingHorizontal: Spacing.large2,
    },
    setLoc: {
        marginBottom: Spacing.small4,
    },
    viewPadding: {
        paddingHorizontal: Spacing.large3,
        paddingBottom: Dimension.xxSmall1,
    },
    subContainer: {
        marginTop: Spacing.large3,
        flex: Dimension.xxxxSmall2,
    },
    listView: {
        paddingBottom: Dimension.xxSmall1,
    },
    mapView: {
        height: windowHeight
    },
    footerBg: {
        height: 80,
        width: Percentages.hundred,
        backgroundColor: Color.black
    },
    marginBxLarge2: {
        marginBottom: Spacing.xLarge2
    }
})