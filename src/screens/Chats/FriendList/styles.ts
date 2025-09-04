import {
  Alignment,
  BorderRadius,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
  Thickness,
} from '@constants/common';
import { rh, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const friendListStyles = StyleSheet.create({
  safeAreaContainer: {
    backgroundColor: Color.chineseBlack,
  },
  headerTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    color: Color.white,
  },
  borderStyle: {
    height: Spacing.xSmall1,
    backgroundColor: Color.dimGray,
    width: Percentages.hundred,
    marginLeft: Percentages.percent18,
  },
  userItemContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.medium2,
  },
  avatar: {
    width: Spacing.xxLarge3,
    height: Spacing.xxLarge3,
    borderRadius: BorderRadius.large2,
    marginRight: Spacing.medium4,
    marginLeft: Spacing.medium3,
    borderWidth: Thickness.small2,
    borderColor: Color.white,
  },
  userInfoContainer: {
    flex: Spacing.xSmall1,
  },
  username: {
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
  },
  role: {
    fontSize: FontSizes.fontSmall4,
    color: Color.lightGrey,
    fontFamily: Fonts.sfProRegular,
  },
  moreOptionsButton: {
    padding: Spacing.small4,
  },
  bottomShareContainer: {
    marginHorizontal: rw(Spacing.large3),
    alignSelf: Alignment.center,
    borderRadius: BorderRadius.medium4,
    paddingVertical: rw(Spacing.large3),
    paddingHorizontal: rw(Spacing.large2),
    backgroundColor: Color.greyDark,
  },
  scanQRButton: {
    marginTop: rh(Spacing.medium1),
  },
  buttonTitle: {
    marginLeft: rw(Spacing.small3),
  },
  continueButtonWrapper: {
    paddingTop: Spacing.medium1,
    width: Percentages.percent90,
    alignSelf: Alignment.center,
    justifyContent: Alignment.center,
  },
  continueButton: {
    height: rh(Spacing.large2),
    marginBottom: rh(Spacing.medium3),
  },
});
