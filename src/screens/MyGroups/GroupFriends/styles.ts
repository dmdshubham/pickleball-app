import {
  Alignment,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

const HeightWidth = {
  profilePic: 156,
  editIcon: 32,
};

export const ownStyle = StyleSheet.create({
  container: { backgroundColor: Color.jetBlack },
  subView: {
    flexGrow: Spacing.xSmall1,
    padding: Spacing.medium4,
    backgroundColor: Color.jetBlack,
  },
  profileView: {
    height: HeightWidth.profilePic,
    width: HeightWidth.profilePic,
    borderRadius: HeightWidth.profilePic / 2,
    backgroundColor: Color.white,
  },
  profileEdit: {
    bottom: Percentages.percent20,
    left: Percentages.percent60,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: Color.arcticLime,
    width: HeightWidth.editIcon,
    height: HeightWidth.editIcon,
    borderRadius: HeightWidth.editIcon / 2,
  },
  imageStyle: {
    height: HeightWidth.profilePic,
    width: HeightWidth.profilePic,
    borderRadius: HeightWidth.profilePic / 2,
  },
  saveStyle: {
    position: Position.absolute,
    bottom: Dimension.xxSmall3,
    width: Percentages.percent90,
    alignSelf: Alignment.center,
  },
  headerStyle: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Height.height24,
    color: Color.white,
  },
  textStyle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Height.height24,
    color: Color.white,
    marginTop: Spacing.xLarge3,
  },
  userItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium4,
    backgroundColor: Color.jetBlack,
    paddingBottom: Spacing.medium2,
  },
  borderLine: {
    flex: Flex.flex1,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  name: {
    color: Color.white,
    fontSize: Spacing.medium4,
    fontFamily: Fonts.workSansMedium,
    lineHeight: Spacing.large3,
  },
  searchContainer: {
    padding: Spacing.medium4,
    paddingBottom: Spacing.xxSmall,
    backgroundColor: Color.jetBlack,
    paddingTop: Spacing.small4,
  },
});
