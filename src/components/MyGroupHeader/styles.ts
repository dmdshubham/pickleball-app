import {
  Alignment,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  Height,
  Spacing,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  userItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    padding: Spacing.medium4,
    backgroundColor: Color.jetBlack,
  },
  avatar: {
    width: Height.height60,
    height: Height.height60,
    borderRadius: Height.height30,
    marginRight: Spacing.medium2,
  },
  borderLine: {
    flex: Flex.flex1,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.medium2,
  },
  name: {
    color: Color.white,
    fontSize: Spacing.large1,
    fontFamily: Fonts.workSansSemiBold,
    lineHeight: Spacing.large3,
    flex: Flex.flex1,
  },
  defaultImage: {
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    width: Height.height48,
    height: Height.height48,
    borderRadius: Height.height24,
    backgroundColor: Color.lightGrey,
  },
  imageWrapper: {
    overflow: Overflow.HIDDEN,
    marginRight: Spacing.small4,
  },
});
