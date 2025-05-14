import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  Dimension,
  FlexDirection,
  BorderRadius,
  Alignment,
  Percentages,
  BorderWidth,
} from '@constants/common';

export const styles = StyleSheet.create({
  locTxt: {
    marginTop: Dimension.xxSmall3,
    marginBottom: Spacing.small3,
  },
  locContainer: {
    flexDirection: FlexDirection.row,
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    paddingVertical: Spacing.medium2,
    paddingHorizontal: Spacing.large1,
    justifyContent: Alignment.space_between,
    marginTop: Spacing.large1,
    alignItems: Alignment.center,
  },
  edit: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: Color.arcticLime,
    width: Dimension.xSmall3,
    height: Dimension.xSmall3,
    borderRadius: Dimension.medium1 / 2,
  },
  courtTxt: {
    flex: Spacing.xSmall1,
    marginHorizontal: Spacing.medium2,
  },
  flatlistStyle: {
    gap: Spacing.small2,
    paddingBottom: Spacing.spacing550,
  },
  courtName: {
    width: Percentages.percent80,
    marginLeft: Spacing.medium4,
  },
  courtListViewItem: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_around,
    paddingVertical: Spacing.small3,
    paddingRight: Spacing.medium1,
    alignItems: Alignment.center,
  },
  courtNameContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    marginLeft: -Spacing.small4,
  },
  locationContainer: {
    flexGrow: Dimension.xxxxSmall2,
    marginTop: Spacing.medium4,
  },
  mainContainer: {
    flex: Dimension.xxxxSmall2,
  },
  listItemView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  checkButton: {
    height: Dimension.xxSmall3,
    width: Dimension.xxSmall3,
    borderColor: Color.lightGrey,
    borderRadius: BorderRadius.medium1,
    borderWidth: BorderWidth.small1,
  },
  listFirstItemView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    flex: Spacing.xSmall1,
  },
  textStyle: {
    marginLeft: Spacing.medium4,
    width: Percentages.percent80,
    marginTop: Spacing.small5,
  },
  width100: { width: Percentages.hundred },
  accessLocationContainer: {
    flex: Dimension.xxxxSmall2,
    marginTop: Spacing.large2,
  },
  margin0: {
    marginHorizontal: Spacing.xxSmall,
  },
  loadingView: {
    height: Percentages.hundred,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
});
