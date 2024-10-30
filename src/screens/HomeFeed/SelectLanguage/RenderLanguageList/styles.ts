import {
  Alignment,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    backgroundColor: Color.greyDark,
    marginBottom: Spacing.small4,
    borderRadius: Spacing.xLarge3,
    paddingHorizontal: Spacing.large3,
    paddingVertical: Spacing.medium2,
  },
  checkBoxStyle: {
    backgroundColor: Color.purpleBlue,
    height: Spacing.large2,
    width: Spacing.large2,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    borderRadius: Spacing.medium1,
  },
  languageTxt: {
    fontFamily: Fonts.sfProMedium,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large2,
    color: Color.white,
  },
  countryTxt: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontSmall2,
    lineHeight: Spacing.medium4,
    color: Color.white,
  },
  unCheckedBoxStyle: {
    borderColor: Color.lightGrey,
    borderWidth: 1,
    height: Spacing.large2,
    width: Spacing.large2,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    borderRadius: Spacing.medium1,
  },
  iselectedTab: {
    borderColor: Color.arcticLime,
    borderWidth: BorderWidth.small1,
  },
});
