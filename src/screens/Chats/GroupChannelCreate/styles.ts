import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
  Thickness,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const channelCreateStyles = StyleSheet.create({
  headerTitle: {
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
  },
  headerRightText: {
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
  },
  userProfileImage: {
    height: Dimension.xSmall4,
    width: Dimension.xSmall4,
    borderRadius: Dimension.xSmall4 / Spacing.small1,
    backgroundColor: Color.gray,
    marginRight: Spacing.medium4,
  },
  chatUserBar: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingLeft: Spacing.medium4,
    height: Dimension.xLarge1,
  },
  nameRowContainer: {
    alignItems: Alignment.center,
    borderBottomColor: Color.dimGray,
    borderBottomWidth: Spacing.xSmall1,
    justifyContent: Alignment.space_between,
    flex: Spacing.xSmall1,
    flexDirection: FlexDirection.row,
    height: Percentages.hundred,
    paddingRight: Spacing.medium2,
  },
  emptyCircle: {
    height: Dimension.xxSmall1,
    width: Dimension.xxSmall1,
    borderRadius: Dimension.xxSmall1 / Spacing.small1,
    borderWidth: Thickness.small1,
    borderColor: Color.lightGrey,
  },
  safeAreaContiner:{
    flex:Spacing.xSmall1,
    backgroundColor:Color.chineseBlack
  }
});
