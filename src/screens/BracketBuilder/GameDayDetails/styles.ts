import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  FontSizes,
  Percentages,
  Spacing,
} from '@constants/common';

export const gameDayInfoStyles = StyleSheet.create({
  safeAreaContainer: {
    backgroundColor: Color.chineseBlack,
  },
  parentContainer: {
    backgroundColor: Color.black,
    flex: Flex.flex1,
  },
  headerContainer: {
    backgroundColor: Color.chineseBlack,
  },
  headerTitleStyle: {
    fontSize: FontSizes.fontMedium3,
  },
  sectionHeaderStyle: {
    backgroundColor: Color.borderColor,
    paddingHorizontal: Spacing.medium1,
    height: Dimension.medium4,
    justifyContent: Alignment.center,
  },
  gameDayDateContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    padding: Spacing.medium2,
    backgroundColor: Color.chineseBlack,
  },
  gameDayDateTextWrapper: {
    flex: Flex.flex1,
  },
  gameDayDateTextIconWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  itemSeparator: {
    height: Spacing.xSmall1,
    width: Percentages.hundred,
    backgroundColor: Color.aquaMarine1,
  },
  gameDayTimeTextStyle: {
    marginRight: Spacing.medium1,
  },
});
