import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  windowHeight,
  Percentages,
  Alignment,
  Position,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';

export const styles = StyleSheet.create({
  listMainView: {
    borderRadius: BorderRadius.medium4,
    backgroundColor: Color.greyDark,
    overflow: Overflow.HIDDEN,
  },
  listImgView: {
    backgroundColor: Color.black,
    width: Percentages.hundred,
    height: windowHeight * 0.17,
    borderTopLeftRadius: BorderRadius.medium4,
    borderTopRightRadius: BorderRadius.medium4,
  },
  listTextView: {
    padding: Spacing.large1,
  },
  dateText: {
    marginTop: Spacing.medium1,
  },
  yellowBoxView: {
    width: Spacing.xxLarge3,
    borderRadius: BorderRadius.medium4,
    backgroundColor: Color.arcticLime,
    position: Position.absolute,
    paddingVertical: Spacing.small2,
    alignSelf: Alignment.flex_end,
    alignItems: Alignment.center,
    right: Spacing.medium1,
    top: Spacing.medium1,
  },
  discountText: {
    color: Color.black,
  }
});
