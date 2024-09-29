import { Alignment, BorderRadius, BorderWidth, Color, Dimension, FlexDirection, Fonts, FontSizes, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  button: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    padding: Spacing.medium1,
    borderRadius: BorderRadius.large4,
    borderWidth: BorderWidth.small1,
    justifyContent: Alignment.space_between,
    marginVertical: Spacing.small4,
    alignSelf: Alignment.flex_start,
  },
  selectedButton: {
    backgroundColor: Color.purpleBlue
  },
  unselectedButton: {
    borderColor: Color.white,
  },
  unselectedText: {
    color: Color.white,
  },
  circle: {
    width: Dimension.xSmall1,
    height: Dimension.xSmall1,
    borderRadius: BorderRadius.medium2,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    marginRight: Spacing.medium1,
  },
  selectedCircle: {
    backgroundColor: Color.eerieBlack,
  },
  unselectedCircle: {
    backgroundColor: Color.black,
    borderColor: Color.white,
    borderWidth: BorderWidth.small1,
  },
  label: {
    fontSize: FontSizes.fontLarge2,
    marginRight: Spacing.medium1,
    fontFamily: Fonts.workSansMedium,
  },
  selectedText: {
    color: Color.white,
  },
});
