import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Spacing
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.chineseBlack,
    flex: Spacing.xSmall1,
  },
  headerTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    color: Color.white,
    marginLeft: Spacing.large2,
  },
  userprofileView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between
  },
  contentContainer:{
    maxWidth:Percentages.percent60,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },

  profileImageView: {
    height: Spacing.xxLarge1,
    width: Spacing.xxLarge1,
    borderRadius: BorderRadius.large50,
  },
  detailContainer: {
    marginLeft: Spacing.medium4,
  },
  noUserFound: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
  },
  followButton: {
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
    borderRadius: BorderRadius.large2,
    alignItems: Alignment.flex_end,
    justifyContent: Alignment.center,
    paddingHorizontal:24,
    paddingVertical:6
  },
  buttonText: {
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    fontSize: FontSizes.fontMedium1,

  },
  listContainer: {
    marginTop: Spacing.medium3,
    paddingHorizontal: Spacing.medium4,
  },
  seperator:{
    height:Height.height1, 
    backgroundColor: Color.dimGray, 
    marginLeft:Percentages.percent15,
    marginVertical:Spacing.medium3
  },
  userNameFont: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
  },
});
