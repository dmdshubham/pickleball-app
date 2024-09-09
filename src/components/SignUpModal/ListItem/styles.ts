import { StyleSheet } from 'react-native';
import {
  Spacing,
  FlexDirection,
  Color,
  BorderRadius,
  Fonts, 
  FontSizes
} from '@constants/common';

export const styles = StyleSheet.create({
  listItemView: {
    flexDirection: FlexDirection.row,
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    padding: Spacing.medium2,
  },
  title: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium5,
    marginBottom: Spacing.small4
  },
  desc: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontSmall4,
  },
  columnView: {
    marginLeft: Spacing.small4,
    paddingRight: Spacing.medium2,
  }
});
