import { Alignment, BorderRadius, Color, FlexDirection, Percentages, Spacing } from "@constants/common";
import { DarkTheme, LightTheme } from "@styles/theme/theme";
import { StyleSheet } from "react-native";

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
StyleSheet.create({
  linkContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    borderColor: Color.dimGray,
    paddingBottom: Spacing.small4,
    marginTop: Spacing.small3
  },
  rowCenter: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center
  },
  linkText: {
    marginLeft: Spacing.small4,
    width: Percentages.percent80,
  },
  iconButton: {
    padding: Spacing.small4,
    backgroundColor: theme.colors.primary,
    borderRadius: BorderRadius.large50,
  },
  titleContainer:{
    justifyContent: Alignment.space_between,
    flexDirection: FlexDirection.row,
    paddingBottom: Spacing.medium3,
  }
});