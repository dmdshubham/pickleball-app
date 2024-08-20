import { StyleSheet } from 'react-native';
import {
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  Fonts,
  FontSizes,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    flexGrow: Dimension.xxxxSmall2,
  },
  searchBoxContainer: {
    position: Position.relative,
    zIndex: 10,
  },
  searchBox: {
    marginHorizontal: Spacing.medium4,
    marginVertical: Spacing.large1,
  },
  input: {
    flex: Dimension.xxxxSmall2,
    paddingVertical: Spacing.small4,
    fontSize: FontSizes.fontLarge2,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
  },
  suggestionsContainer: {
    position: Position.absolute,
    top: Percentages.percent80,
    left: Dimension.xxxxSmall1,
    right: Dimension.xxxxSmall1,
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium2,
    zIndex: 20,
    marginHorizontal: Spacing.medium3,
  },
  suggestionItem: {
    padding: Spacing.medium2,
    borderBottomWidth: BorderWidth.small1,
    borderBottomColor: Color.dimGray,
    color: Color.white,
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
  },
  separator: {
    height: Dimension.xxxxSmall2,
    backgroundColor: Color.dimGray,
  },
});
