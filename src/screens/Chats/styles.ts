import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.jetBlack,
  },
  chatHeaderWrapper: {
    paddingTop: Spacing.large3,
    paddingHorizontal: Spacing.large3,
  },
  safeAreaContianer: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.chineseBlack,
  },
  chatTypeView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    backgroundColor: Color.chineseBlack,
    paddingVertical: Spacing.medium4,
    paddingHorizontal: Spacing.medium4,
    borderRadius: Spacing.medium4,
    marginVertical: Spacing.small3,
    marginHorizontal: Spacing.large2,
    borderWidth: BorderWidth.small1,
    borderColor: Color.raisinCharcoal,
  },
  rowFlex: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  marginL10: {
    marginLeft: Spacing.medium1,
  },
  headerTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
  },
  headerContainer: {
    backgroundColor: Color.chineseBlack,
  },
  toggleContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.large3,
    paddingHorizontal: Spacing.medium4,
    backgroundColor: Color.jetBlack,
  },
  searchContainer: {
    padding: Spacing.medium4,
    paddingBottom: Spacing.xxSmall,
    backgroundColor: Color.jetBlack,
    paddingTop: Spacing.large4,
  },
  searchBox: {
    height: Height.height48,
  },
  searchTitle: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    marginLeft: Spacing.large2,
  },
  paddingTop: {
    paddingTop: Spacing.xxSmall,
  },
});
