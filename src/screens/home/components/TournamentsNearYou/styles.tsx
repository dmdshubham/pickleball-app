import { StyleSheet } from "react-native";
import { Color, Spacing, Percentages, BorderRadius, FlexDirection, Thickness, Alignment, Dimension, windowHeight, windowWidth } from "@constants/common";

export const styles = StyleSheet.create({
  modalView: {
    width: Percentages.hundred,
    backgroundColor: Color.black,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    shadowColor: Color.black,
    shadowOffset: {
      width: Dimension.xxxxSmall1,
      height: Spacing.small1,
    },
    shadowOpacity: 0.6,
    shadowRadius: BorderRadius.small2,
    elevation: 5,
    paddingBottom: Dimension.xxxLarge1,
  },
  topHeadingView: {
    backgroundColor: Color.greyDark,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    flexDirection: FlexDirection.row,
    padding: Spacing.large3,
  },
  headingTitleView: {
    marginLeft: Spacing.medium4,
    flex: Spacing.xSmall1,
  },
  closeImgStyle: {
    width: Dimension.medium1,
    alignItems: Alignment.flex_end
  },
  countStyle: {
    marginTop: Spacing.small3,
  },
  flatlistStyle: {
    gap: Spacing.medium4,
  },
  listItemView: {
    backgroundColor: Color.greyDark,
    borderRadius: Spacing.medium4,
    flexDirection: FlexDirection.row,
    padding: Spacing.large3,
  },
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
  listContainer: {
    marginTop: Spacing.medium1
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