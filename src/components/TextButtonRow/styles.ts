import { Alignment, FlexDirection } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    cardView: {
        flexDirection:FlexDirection.row, 
        justifyContent:Alignment.space_between, 
        alignItems:Alignment.center
    },
    textWidth: {
        width: '60%'
    },
})