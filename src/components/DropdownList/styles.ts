import {
  Alignment,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Position,
  Spacing,
  Thickness,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    width: Percentages.percent30,
    marginTop: Spacing.medium4,
    zIndex: 1,
  },
  dropdown: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    paddingVertical: Spacing.medium1,
    backgroundColor: Color.black,
    borderBottomWidth: Thickness.small1,
    borderColor: Color.dimGray,
    borderRadius: Spacing.small2,
    zIndex: 0,
  },
  selectedText: {
    fontSize: FontSizes.fontLarge2,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
    zIndex: 0,
  },
  dropdownList: {
    position: Position.absolute,
    top: Spacing.xxxLarge4,
    left: 0,
    right: 0,
    backgroundColor: Color.black,
    borderWidth: Thickness.small1,
    borderColor: Color.dimGray,
    borderRadius: Spacing.small2,
    zIndex: 2000,
  },
  dropdownItem: {
    padding: Spacing.medium1,
    borderBottomWidth: Thickness.small1,
    borderBottomColor: Color.dimGray,
    backgroundColor: Color.black,
  },
  editProfileStyle: { width: Percentages.hundred, marginTop: 0 },
  editView: { position: Position.relative, top: Spacing.xxSmall },
  itemStyle: {
    borderColor: Color.dimGray,
    borderWidth: BorderWidth.small1,
    borderTopWidth: BorderWidth.extraSmall,
    borderBottomWidth: isiOS ? BorderWidth.small1 : BorderWidth.extraSmall,
  },
});
