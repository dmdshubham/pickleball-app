import { Alignment, BorderRadius, Color, Position, Spacing, Height, windowWidth, ResizeMode } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    image: {
      width: windowWidth - Spacing.xxxLarge3,
      height: Height.height314 ,
      resizeMode: ResizeMode.cover,
    },
    yellowBoxView: {
        width: Spacing.xxLarge3,
        borderRadius: BorderRadius.medium4,
        backgroundColor: Color.arcticLime,
        position: Position.absolute,
        paddingVertical: Spacing.small2,
        alignSelf: Alignment.flex_end,
        alignItems: Alignment.center,
        right: Spacing.medium1,
        top: Spacing.medium1,
      },
      discountText: {
        color: Color.black,
      }
  });