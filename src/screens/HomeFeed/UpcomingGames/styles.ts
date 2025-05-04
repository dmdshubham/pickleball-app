import { Alignment, Color, FlexDirection, Percentages, Width } from "@constants/common";
import { StyleSheet } from "react-native";
import { CARD_WIDTH, SEPARATOR_WIDTH } from "./index";

export const styles = StyleSheet.create({
    cardWrapper: {
      width: CARD_WIDTH,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    verticalLine: {
      width: Width.width1,
      height: Percentages.percent90,
      backgroundColor: Color.greyDark,
      marginLeft: SEPARATOR_WIDTH - Width.width1,
    },
  });