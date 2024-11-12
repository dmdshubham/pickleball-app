import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  cardContainer: {
    width: Percentages.percent48,
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium2,
    paddingVertical: Spacing.large2,
    alignItems: Alignment.center,
  },
  initialsCircle: {
    width: Dimension.medium3,
    height: Dimension.medium3,
    borderRadius: BorderRadius.large4,
    backgroundColor: Color.white,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  initialsText: {
    fontFamily: Fonts.sfProMedium,
    fontSize: FontSizes.fontMedium3,
    color: Color.spanishDarkGray,
  },
  nameText: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontSmall4,
    color: Color.white,
    textAlign: Alignment.center,
    paddingVertical: Spacing.small4,
  },
  followButton: {
    backgroundColor: Color.arcticLime,
    paddingHorizontal: Spacing.medium1,
    paddingVertical: Spacing.small3,
    borderRadius: BorderRadius.large2,
    width: Dimension.xxxxLarge2,
    alignItems: Alignment.center,
    borderWidth: BorderWidth.small1,
  },
  followButtonText: {
    fontFamily: Fonts.workSansMedium,
    color: Color.chineseBlack,
    fontSize: FontSizes.fontSmall2,
  },
  followingSuggetionButton: {
    backgroundColor: Color.transparent,
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
    width: Dimension.xxxxLarge2,
  },
  followingSuggestionButtonText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontSmall2,
    color: Color.white,
  },
});
