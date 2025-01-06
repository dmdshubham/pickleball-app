import { Alignment, BorderRadius, Color, Dimension, Spacing } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    overlay: {
        flex: Dimension.xxxxSmall2,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: Alignment.flex_end,
      },
      bottomSheet: {
        backgroundColor: Color.black,
        borderTopLeftRadius: BorderRadius.large2,
        borderTopRightRadius: BorderRadius.large2,
        paddingHorizontal: Spacing.medium4,
      },
})