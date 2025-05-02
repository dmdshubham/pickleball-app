import { Alignment, Color, Dimension, FlexDirection, Fonts, FontSizes, Height, IconSize, Percentages, Spacing, Width } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    padding: Spacing.small4,
  },
  iconContainer: {
    width: IconSize.iconSize40,
    height: IconSize.iconSize40,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    marginRight: Spacing.small3,
  },
  content: {
    flex: Dimension.xxxxSmall2,
  },
  name: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    marginBottom: Spacing.small2,
    color: Color.white,
  },
  info: {
    fontSize: FontSizes.fontSmall4,
    color: Color.white,
    fontFamily: Fonts.interRegular,
  },
  verticalLine: {
    width: Width.width1,
    height: Percentages.hundred,
    backgroundColor: Color.greyDark,
  },
});
