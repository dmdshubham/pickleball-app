import {
  Alignment,
  BorderRadius,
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
    padding: Spacing.medium2,
    backgroundColor: Color.jetBlack,
    borderColor: Color.shadowGray,
    borderRadius: Spacing.medium2,
    zIndex: 0,
    borderWidth: 1,
  },
  selectedText: {
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    fontFamily: Fonts.interRegular,
    zIndex: 0,
  },
  dropdownList: {
    position: Position.absolute,
    top: Spacing.xxxLarge4,
    left: 0,
    right: 0,
    backgroundColor: Color.black,
    borderWidth: Thickness.small1,
    borderColor: Color.shadowGray,
    borderRadius: Spacing.small2,
    zIndex: 2000,
  },
  dropdownItem: {
    padding: Spacing.medium1,
    backgroundColor: Color.black,
  },
  editProfileStyle: { width: Percentages.hundred, marginTop: 0 },
  editView: { position: Position.relative, top: Spacing.xxSmall },
  itemStyle: {
    borderColor: Color.shadowGray,
    borderWidth: BorderWidth.small1,
    borderTopWidth: BorderWidth.extraSmall,
    borderBottomWidth: isiOS ? BorderWidth.small1 : BorderWidth.extraSmall,
    borderRadius: BorderRadius.medium2,
  },
});
