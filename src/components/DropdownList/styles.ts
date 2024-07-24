import { Alignment, Color, FlexDirection, Fonts, FontSizes, Percentages, Position, Spacing, Thickness } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    width: Percentages.percent45,
    marginTop: Spacing.medium4,
    zIndex: 1,
  },
  dropdown: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    padding: Spacing.medium1,
    backgroundColor: Color.black,
    borderBottomWidth: Thickness.small1,
    borderColor: Color.dimGray,
    borderRadius: Spacing.small2,
  },
  selectedText: {
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    fontFamily: Fonts.workSansMedium
  },
  dropdownList: {
    position: Position.absolute,
    top: Spacing.xxxLarge4, // Adjust based on the height of the dropdown button
    left: 0,
    right: 0,
    backgroundColor: Color.black,
    borderWidth: Thickness.small1,
    borderColor: Color.dimGray,
    borderRadius: Spacing.small2,
    zIndex: 2000, // Ensure it overlays on top of other views
  },
  dropdownItem: {
    padding: Spacing.medium1,
    borderBottomWidth: Thickness.small1,
    borderBottomColor: Color.dimGray,
    backgroundColor: Color.black
  },
});
