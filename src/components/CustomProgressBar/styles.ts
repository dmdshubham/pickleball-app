import { StyleSheet } from "react-native";
import { BorderRadius, Color, Dimension, Percentages } from "../../constants/common";

export const styles = StyleSheet.create({
    container: {
      height: Dimension.xxxSmall1,
      backgroundColor: Color.gray,
      borderRadius: BorderRadius.extraLarge,
      overflow: 'hidden',
    },
    progressBar: {
      height: Percentages.hundred,
      borderRadius: BorderRadius.extraLarge,
      borderTopLeftRadius: BorderRadius.extraLarge,
      borderBottomLeftRadius: BorderRadius.extraLarge,
    },
  });