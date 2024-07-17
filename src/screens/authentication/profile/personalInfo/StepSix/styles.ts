import { Color, Dimension, FlexDirection, Spacing } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: { 
        flex: Dimension.xxxxSmall2, 
        backgroundColor: Color.white
    },
    bottomTexts: {
        flexDirection: FlexDirection.row, 
        justifyContent: 'space-between', 
        marginVertical: Spacing.xLarge2
    }
  });