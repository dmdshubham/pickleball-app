import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
  Width,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    marginTop: Spacing.large2,
  },
  toggleTxt: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
  },
  msg: {
    marginTop: Spacing.medium2,
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Spacing.large2,
    color: Color.white,
  },
  ghostModeOnmsg: {
    marginTop: Spacing.large1,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large3,
    color: Color.white,
  },
  linkView: {
    flexDirection: FlexDirection.row,
    height: Spacing.xxxLarge3,
    borderColor: Color.shadowGray,
    borderWidth: Width.width1,
    borderRadius: Spacing.medium2,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium2,
    paddingVertical: Spacing.medium1,
    justifyContent: Alignment.space_between,
    marginTop: Spacing.small4,
  },
  link: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large2,
    color: Color.white,
    width: '70%',
  },
  copyTxt: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Spacing.large2,
    color: Color.black,
  },
  copyTxtView: {
    width: Spacing.spacing77,
    height: Spacing.xLarge1,
    backgroundColor: Color.arcticLime,
    borderRadius: Spacing.large3,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
});
