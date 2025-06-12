
import { StyleSheet } from 'react-native';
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
} from '@constants/common';
import { rw } from '@utils/commonUtils';

export const styles = StyleSheet.create({
  centeredView: {
    flex: Dimension.xxxxSmall2,
    justifyContent: Alignment.flex_end,
    alignItems: Alignment.center,
  },
  modalView: {
    width: Percentages.hundred,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    paddingVertical: Spacing.large4,
    shadowColor: Color.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  bottomSheet: {
    marginHorizontal: rw(Spacing.large3),
    alignSelf: Alignment.center,
    borderRadius: BorderRadius.medium4,
    paddingVertical: rw(Spacing.large3),
    paddingHorizontal: rw(Spacing.large2),
    backgroundColor: Color.greyDark,
  },
  btnLogin: {
    marginTop: Spacing.medium4,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  reportDescriptionText: {
    color: Color.white,
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Spacing.large2,
    marginTop: Spacing.medium2,
  },
  alertText: {
    color: Color.white,
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
  },
  spacing16: {
    marginRight: Spacing.medium2,
  },
  linkView: {
    flexDirection: FlexDirection.row,
    borderRadius: Spacing.medium2,
    alignItems: Alignment.center,
    paddingVertical: Spacing.medium1,
    justifyContent: Alignment.space_between,
  },
  link: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large2,
    color: Color.white,
    width: Percentages.percent70,
  },
  copyTxtView: {
    width: Spacing.xxLarge1,
    height: Spacing.xxLarge1,
    backgroundColor: Color.arcticLime,
    borderRadius: Spacing.large3,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
})