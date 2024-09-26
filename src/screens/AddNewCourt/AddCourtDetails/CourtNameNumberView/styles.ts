import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderWidth,
  Color,
  Dimension,
  Fonts,
  FontSizes,
  Percentages,
  Spacing
} from '@constants/common';

const ITEM_HEIGHT = 50;

export const styles = StyleSheet.create({
  container: {
    width: Percentages.hundred,
  },
  courtName: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
  },
  courtNameInput: {
    borderBottomColor: Color.dimGray,
    borderBottomWidth: BorderWidth.small1,
    paddingVertical: Spacing.medium1,
    fontSize: FontSizes.fontLarge2,
    marginBottom: Spacing.large3,
  },
  numberContainer: {
    height: ITEM_HEIGHT * 3, // Visible items
    overflow: 'hidden',
    borderBottomColor: Color.dimGray,
    borderBottomWidth: BorderWidth.small1,
  },
  item: {
    height: ITEM_HEIGHT,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    width: Percentages.percent45
  },
  itemText: {
    fontSize: FontSizes.fontLarge2,
    color: Color.dimGray,
  },
  selectedItemText: {
    color: Color.white,
    fontFamily: Fonts.workSansBold,
  },
  horizontalLine: {
    height: Dimension.xxxxSmall2,
    backgroundColor: Color.dimGray,
  },
  numberView: {
    alignSelf: Alignment.flex_start, 
    marginStart: Spacing.xxxLarge4
  }
});
