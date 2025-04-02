import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Percentages,
  Spacing,
  Thickness,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.chineseBlack,
  },
  chatHeaderWrapper: {
    paddingTop: Spacing.large3,
    paddingHorizontal: Spacing.large3,
  },
  safeAreaContianer: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.chineseBlack,
  },
  headerTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    color: Color.white,
  },
  tabWrapper: {
    paddingVertical: Dimension.xxSmall2,
    marginTop: Spacing.small4,
  },
  topTabBottomBar: {
    borderBottomColor: Color.white,
    borderBottomWidth: Thickness.medium1,
  },
  commonTopTabBottomBar: {
    borderBottomColor: Color.aquaMarine1,
    borderBottomWidth: Thickness.small1,
  },
  topTabButton: {
    paddingBottom: Spacing.medium3,
    alignItems: Alignment.center,
    flex: Dimension.xxxxSmall2,
  },
  scrollContent: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  userItemContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.medium2,
  },
  avatar: {
    width: Spacing.xxLarge3,
    height: Spacing.xxLarge3,
    borderRadius: BorderRadius.large2,
    marginRight: Spacing.medium4,
    borderWidth: Thickness.small2,
    borderColor: Color.white,
  },
  userInfoContainer: {
    flex: Spacing.xSmall1,
  },
  username: {
    fontSize: FontSizes.fontMedium4,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
  },
  cityDetail: {
    fontSize: FontSizes.fontSmall4,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
  },
  searchName: {
    fontSize: FontSizes.fontLarge2,
    fontWeight: FontWeight.medium,
    color: Color.dimGray,
    fontFamily: Fonts.workSansMedium,
  },
  searchContainer: {
    height: Dimension.xLarge1,
    flexDirection: FlexDirection.row,
    backgroundColor: Color.greyDark,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium2,
  },
  friendsContainer: {
    marginHorizontal: Spacing.large2,
    marginBottom: Spacing.medium3,
    flex: Dimension.xxxxSmall2,
    flexDirection: FlexDirection.column,
    justifyContent: Alignment.space_between,
  },
  inputContainer: {
    width: Percentages.percent90,
    justifyContent: Alignment.center,
    height: Height.height30,
  },
});
