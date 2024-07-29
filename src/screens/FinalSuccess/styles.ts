import { Alignment, Color, FlexDirection, Percentages, Position, Spacing } from "@constants/common";
import { isiOS } from "@constants/platform";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    modalView: {
      width: Percentages.percent85,
      backgroundColor: Color.black,
      position: Position.absolute,
      alignSelf: Alignment.center,
      bottom: isiOS ? Spacing.large4 : Spacing.xxxxLarge2,
      paddingVertical: Spacing.large3,
      paddingHorizontal: Spacing.medium4,
      borderRadius: Spacing.medium4
    },
    btnLogin: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      marginVertical: Spacing.medium4
    },
    spacing16: {
      marginRight: Spacing.medium4
    },
    spacingBtns: {
      marginTop: Spacing.medium4,
      marginBottom: Spacing.xxSmall
    },
   
  });