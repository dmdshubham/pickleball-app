import { StyleSheet } from "react-native";
import { Alignment, FlexDirection, Spacing, windowWidth } from "../../../../../constants/common";

export const styles = StyleSheet.create({
    topView: {
        flexDirection: FlexDirection.row,
        alignItems: Alignment.center,
      },
      stepperContainer: {
        width: windowWidth * 0.8,
      },
})