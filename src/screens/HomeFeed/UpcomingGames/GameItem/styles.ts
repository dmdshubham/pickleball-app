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
  name: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
  },
  info: {
    fontSize: FontSizes.fontSmall4,
    fontFamily: Fonts.workSansRegular,
    marginTop: Spacing.small3,
  },
  devider: {
    height: Spacing.small2,
    marginVertical: Spacing.small4,
  },
  dateContainer: {
    marginTop: Spacing.small3,
  },
  verticalLine: {
    width: Width.width1,
    height: Percentages.hundred,
    backgroundColor: Color.greyDark,
  },
});
