import { Alignment, BorderRadius, BorderWidth, Color, Dimension, FlexDirection, FontSizes, FontWeight, Height, Spacing, Width } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  dateContainer: {
    flexDirection: FlexDirection.row,
    alignItems:Alignment.center,
    backgroundColor: Color.transparent,
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.small4,
    borderRadius: Spacing.large3,
    marginBottom: Spacing.medium2,
    borderWidth: BorderWidth.small1,
    borderColor:Color.arcticLime,
  },
  calendarIcon: {
    fontSize: Spacing.medium4,
    marginRight: Spacing.small4,
  },
  dateText: {
    color:Color.white,
    fontSize: FontSizes.fontMedium1,
    flex: Dimension.xxxxSmall2,
    textAlign:Alignment.center,
  },
  tabsContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    flexWrap: FlexDirection.wrap ,
  },
  tab: {
    alignItems:Alignment.center,
    justifyContent:Alignment.center,
    paddingTop:Spacing.medium2,
    paddingBottom:Spacing.small4,
    borderRadius:BorderRadius.medium4,
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
  },
  activeTab: {
    backgroundColor:Color.arcticLime,
    borderColor: Color.arcticLime,
  },
  tabLabel: {
    color: Color.white,
    fontSize: FontSizes.fontSmall2,
    fontWeight:FontWeight.normal,
    paddingTop:Spacing.small3
  },
  activeTabLabel: {
    color:Color.chineseBlack,
  },
});