import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  FontSizes,
  Alignment,
  Fonts,
  Height,
  Flex,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.chineseBlack,
    flex: Spacing.xSmall1,
  },
  subContainer: {
    backgroundColor: Color.jetBlack,
    flex: Spacing.xSmall1,
  },
  skipButton: {
    height: Spacing.large3,
    width: Spacing.xxxxLarge1,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    alignSelf: Alignment.flex_end,
    marginBottom: Spacing.large3,
    marginTop: Spacing.small3,
  },
  searchContainer: {
    padding: Spacing.large2,
    paddingBottom: Spacing.xxSmall,
  },
  searchBox: {
    height: Height.height48,
  },
  searchTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    marginLeft: Spacing.large2,
  },
  sepreterView: {
    height: Spacing.xSmall1,
    backgroundColor: Color.dimGray,
    marginLeft: Spacing.xxxxLarge2,
  },
  headerTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    marginLeft: Spacing.large2,
  },
  headerContainer: {
    backgroundColor: Color.chineseBlack,
  },
  innerContainer: {
    backgroundColor: Color.jetBlack,
    flex: Flex.flex1,
  },
  listContainer: {
    paddingHorizontal: Spacing.medium4,
  },
  listItemContainer: {
    marginVertical: Spacing.medium1,
    alignItems: Alignment.flex_start,
  },
  noUserFound: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    alignSelf: Alignment.center,
  },
  alertText: {
    color: Color.white,
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
  },
});
