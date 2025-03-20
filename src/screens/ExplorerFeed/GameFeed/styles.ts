import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  Dimension,
  FlexDirection,
  Alignment,
  Percentages,
  Fonts,
  FontSizes,
  Position,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flex: Dimension.xxxxSmall2,
  },
  listView: {
    paddingHorizontal: Spacing.large3,
  },
  hrFlex: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginBottom: Spacing.small4,
    justifyContent: Alignment.space_between,
  },
  flatlistStyle: {
    gap: Spacing.medium4,
  },
  accessLocationContainer: {
    flex: Dimension.xxxxSmall2,
    justifyContent: Alignment.flex_end,
    marginBottom: Spacing.xxLarge3,
  },
  header: {
    width: Percentages.percent92,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginHorizontal: Spacing.medium4,
    marginVertical: Spacing.medium2,
    justifyContent: Alignment.space_between,
  },
  headingText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large3,
    color: Color.white,
  },
  headerView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  footerContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    width: Percentages.percent90,
    marginHorizontal: Spacing.medium4,
    marginVertical: Spacing.medium4,
    position: Position.absolute,
    bottom: Spacing.large2,
    paddingTop: Spacing.large2,
    backgroundColor: Color.black,
  },
  subHeadingText: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
    width: Percentages.percent90,
  },
  cardContainer: {
    backgroundColor: Color.chineseBlack,
    paddingHorizontal: Spacing.xxSmall,
    paddingBottom: Spacing.xxSmall,
  },
  viewContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    width: Percentages.hundred,
    marginBottom: Spacing.small4,
    paddingHorizontal: Spacing.medium4,
  },
  text: {
    fontFamily: Fonts.sfProRegular,
    color: Color.aquaMarine1,
    fontSize: FontSizes.fontSmall4,
    marginLeft: Spacing.small5,
  },
  textView: {
    flexDirection: FlexDirection.row,
    width: Percentages.hundred,
    marginBottom: 7,
    paddingHorizontal: Spacing.medium4,
  },
  cardBottom: {
    backgroundColor: Color.greyDark,
    width: Percentages.hundred,
    paddingHorizontal: Spacing.medium4,
    flexDirection: FlexDirection.row,
    paddingVertical: Spacing.small4,
    borderBottomLeftRadius: Spacing.medium4,
    borderBottomRightRadius: Spacing.medium4,
    justifyContent: Alignment.space_between,
  },
  footerView: {
    flexDirection: FlexDirection.row,
    alignContent: Alignment.center,
  },
  favView: {
    height: Spacing.large3,
    width: Spacing.large3,
    borderRadius: Spacing.medium2,
    backgroundColor: Color.pink,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  emptyView: { alignSelf: Alignment.center, width: Percentages.percent90 },
  lastRow: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    width: Percentages.percent90,
  },
});
