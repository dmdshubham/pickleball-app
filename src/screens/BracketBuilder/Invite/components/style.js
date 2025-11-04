import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Percentages,
  Spacing,
  Width,
} from '@constants/common';

export const groupListStyles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.medium1,
  },
  groupContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    width: Percentages.percent75,
  },
  avatar: {
    width: Width.width40,
    height: Height.height40,
    borderRadius: BorderRadius.large4,
    marginRight: Spacing.medium2,
  },
  groupAvatar: {
    width: Width.width48,
    height: Height.height48,
    borderRadius: BorderRadius.large4,
    marginRight: Spacing.medium2,
  },
  groupName: {
    lineHeight: Spacing.large3,
  },
  checkBoxContainer: {
    marginRight: Spacing.small4,
  },
  groupDescriptionContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
});

export const phoneUserStyles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.medium1,
    paddingLeft: Spacing.medium4,
  },
  infoSection: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    flex: Flex.flex1,
  },
  avatarWrapper: {
    width: Width.width48,
    height: Height.height48,
    borderRadius: BorderRadius.large4,
    marginRight: Spacing.medium2,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    overflow: 'hidden',
  },
  textSection: {
    flex: Flex.flex1,
  },
  nameText: {
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
  },
  emailText: {
    fontSize: FontSizes.fontSmall4,
    fontWeight: FontWeight.normal,
    lineHeight: Spacing.large2,
  },
  labelText: {
    fontSize: FontSizes.fontSmall2,
    fontWeight: FontWeight.normal,
    marginTop: Spacing.small2,
  },
  checkboxSection: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.small4,
  },
  moreOptions: {
    width: Spacing.xLarge3,
    borderRadius: Spacing.medium4,
    justifyContent: Alignment.flex_start,
    alignItems: Alignment.flex_start,
    height: Percentages.hundred,
  },
});

export const pickleballUserStyles = StyleSheet.create({
  userItemContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.medium1,
  },
  userInfoSection: {
    flexDirection: FlexDirection.row,
    flex: Flex.flex1,
  },
  avatar: {
    width: Width.width48,
    height: Height.height48,
    borderRadius: BorderRadius.large4,
    marginRight: Spacing.medium2,
  },
  userInfoContainer: {
    flex: Flex.flex1,
    marginRight: Spacing.medium2,
  },
  username: {
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
    width: Percentages.percent80,
  },
  cityDetail: {
    fontSize: FontSizes.fontSmall4,
    fontFamily: Fonts.interRegular,
  },
  rattingText: {
    marginTop: Spacing.small1,
  },
  checkboxSection: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.small4,
  },
  moreOptions: {
    width: Spacing.xLarge3,
    borderRadius: Spacing.medium4,
    justifyContent: Alignment.flex_start,
    alignItems: Alignment.flex_start,
    height: Percentages.hundred,
  },
  flexDirectionRow: { flexDirection: FlexDirection.row },
});
