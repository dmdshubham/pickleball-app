import { StyleSheet } from 'react-native';
import {
  Spacing,
  Fonts,
  FontSizes,
  FlexDirection,
  Alignment,
  Color,
  Height,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignSelf: Alignment.center,
    justifyContent: Alignment.center,
    padding: Spacing.large3,
  },
  subContainer: {
    backgroundColor: Color.chineseBlack,
    padding: Spacing.large3,
    borderRadius: Spacing.medium4,
  },
  heading: {
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
    fontFamily: Fonts.workSansSemiBold,
    marginLeft: Spacing.small2,
  },
  buttonsView: {
    marginTop: Spacing.large3,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  subHeading: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Height.height24,
    color: Color.white,
  },
  btnStyle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Height.height24,
  },
});
