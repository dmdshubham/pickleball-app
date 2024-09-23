import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  FontSizes,
  Fonts,
  Percentages,
  Alignment,
  FlexDirection,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.large3,
  },
  subContainer:{
    flex: 1
  },
  youNotLooking: {
    color: Color.lightGrey,
    marginTop: Spacing.large2,
  },
  scoresTxt: {
    color: Color.white,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Spacing.large3,
    fontFamily: Fonts.workSansMedium,
  },
  inputView: {
    flexBasis: Percentages.percent48,
    fontSize: FontSizes.fontLarge2,
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    lineHeight: Spacing.xLarge3,
    borderBottomWidth: Spacing.xSmall1,
    borderColor: Color.dimGray,
    height: 50,
    marginTop: 8,
    paddingBottom: Spacing.small1,
  },
  headingTxt: {
    color: Color.white,
    fontSize: FontSizes.fontSmall2,
    lineHeight: Spacing.medium4,
    fontFamily: Fonts.workSansMedium,
  },
  gameTime: {
    color: Color.white,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
    fontFamily: Fonts.workSansMedium,
  },
  profileEdit: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: Color.arcticLime,
    width: Spacing.xxLarge3,
    height: Spacing.xxLarge3,
    borderRadius: Spacing.xxLarge3 / 2,
  },
  editView: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  paddingBottom80: {
    paddingBottom: Spacing.xxxxLarge3,
  },
  cardStyle: {
    paddingBottom: Spacing.small4,
    marginBottom: Spacing.large3,
  },
});
