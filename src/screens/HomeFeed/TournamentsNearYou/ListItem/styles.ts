import { StyleSheet } from "react-native";
import { Color, Spacing, BorderRadius, FlexDirection, Alignment, windowWidth } from "@constants/common";

export const styles = StyleSheet.create({
  listMainStyle: {
    marginHorizontal: Spacing.medium4,
    marginTop: Spacing.large3,
  },
  listMainView: {
    width: windowWidth * 0.9,
    borderRadius: BorderRadius.medium4,
    flexDirection: FlexDirection.row
  },
  listImgView: {
    backgroundColor: Color.white,
    width: windowWidth * 0.3,
    borderTopLeftRadius: BorderRadius.medium4,
    borderBottomLeftRadius: BorderRadius.medium4
  },
  listTextView: {
    backgroundColor: Color.greyDark,
    flex: Spacing.xSmall1,
    borderTopRightRadius: BorderRadius.medium4,
    borderBottomRightRadius: BorderRadius.medium4,
    padding: Spacing.medium1
  },
  locationView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginBottom: Spacing.small3
  },
  locationTxt: {
    marginVertical: Spacing.medium1,
    marginLeft: Spacing.small3
  },
  tournamentTitle: {
    marginTop: Spacing.small3
  }
});