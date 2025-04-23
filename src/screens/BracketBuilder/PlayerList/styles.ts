import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  CountInt,
  Dimension,
  Flex,
  FlexDirection,
  FontSizes,
  Height,
  Percentages,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const playerListStyles = StyleSheet.create({
  container: {
    flex: Flex.flex1,
    backgroundColor: Color.black,
    paddingTop: Spacing.medium4,
  },
  headerContainerStyle: {
    backgroundColor: Color.chineseBlack,
    paddingVertical: Spacing.small4,
    paddingHorizontal: Spacing.medium4,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  crossIconStyles: {
    flex: Flex.flexPoint1,
  },
  statusTextStyle: {
    textTransform: 'capitalize',
  },
  renderItemWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    minHeight: Height.height48,
  },
  playerImageWrapper: {
    flex: Flex.flexPoint1,
    alignItems: Alignment.center,
    marginHorizontal: Spacing.medium4,
    marginVertical: Spacing.medium2,
  },
  playerNameTextWrapper: {
    flex: Flex.flex1,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingRight: Spacing.medium2,
    borderBottomColor: Color.dimGray,
    borderBottomWidth: BorderWidth.small1,
    height: Percentages.hundred,
    marginVertical: Spacing.medium2,
  },
  profileImageStyle: {
    height: Dimension.xSmall4,
    width: Dimension.xSmall4,
    borderRadius: Dimension.xSmall4 / CountInt.count2,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
  },
  updateButtonTitleStyle: {
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large3,
  },
  playerNameTextStyle: {
    marginRight: Spacing.small4,
  },
  updateButtonStyle: {
    height: Height.height40,
  },
  listEmptyContainer: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  indicatorContainer: {
    flex: Flex.flex1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  closeIconBG: {
    height: Height.height32,
    width: Height.height32,
    backgroundColor: Color.arcticLime,
    borderRadius: Height.height32 / BorderRadius.small1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
});
