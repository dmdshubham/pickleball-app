import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
  Thickness
} from '@constants/common';
import { rh, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  friendsContainer: {
    paddingHorizontal: Spacing.large2,
    paddingBottom: Spacing.medium3,
    flex: Dimension.xxxxSmall2,
    flexDirection: FlexDirection.column,
    justifyContent: Alignment.space_between,
    backgroundColor:Color.chineseBlack,
  },
  userInfoContainer: {
    flex: Spacing.xSmall1,
  },
  username: {
    fontSize: FontSizes.fontMedium4,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
  },
  userItemContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingBottom: Spacing.medium2,
  },
  avatar: {
    width: Spacing.xxLarge3,
    height: Spacing.xxLarge3,
    borderRadius: BorderRadius.large2,
    marginRight: Spacing.medium4,
    borderWidth: Thickness.small2,
    borderColor: Color.white,
  },
  sendInviteButton: {
    marginTop: rh(Spacing.medium1),
  },
  enableBtnContainer:{
    flexDirection: FlexDirection.row,
    justifyContent:Alignment.flex_end,
    width:Percentages.hundred,
    alignItems:Alignment.center
  },
  buttonStyle:{
    paddingVertical:rw(Spacing.small3), paddingHorizontal: rw(Spacing.medium1), height: 'auto'
  },
 
});
