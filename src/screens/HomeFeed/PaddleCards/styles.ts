import {
  Alignment,
  BorderRadius,
  Color,
  Fonts,
  FontSizes,
  Spacing,
  windowWidth,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { StyleSheet } from 'react-native';

const cardMargin = 4;
const outerMargin = 9;
const cardsPerRow = 3;

const totalSpacing = outerMargin * 2 + cardMargin * 2 * cardsPerRow;

const availableWidth = windowWidth - totalSpacing;
const cardWidth = availableWidth / cardsPerRow;

export const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: Spacing.medium4,
    paddingHorizontal: Spacing.large2,
    alignItems: Alignment.center,
  },
  columnWrapper: {
    justifyContent: Alignment.space_between,
  },
  card: {
    width: cardWidth,
    marginHorizontal: cardMargin,
    height: cardWidth * 1.22,
    borderRadius: BorderRadius.medium4,
    overflow: Overflow.HIDDEN,
    justifyContent: Alignment.flex_end,
    marginVertical: Spacing.small2,
  },
  textContainer: {
    padding: Spacing.small4,
    borderBottomLeftRadius: BorderRadius.medium4,
    borderBottomRightRadius: BorderRadius.medium4,
  },
  count: {
    color: Color.white,
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontLarge4,
  },
  heading: {
    color: Color.white,
    fontFamily: Fonts.workSansBold,
    fontSize: FontSizes.fontMedium3,
  },
  subheading: {
    color: Color.white,
    fontSize: FontSizes.fontSmall4,
    fontFamily: Fonts.workSansSemiBold,
  },
  bgImage: {
    borderRadius: BorderRadius.medium4,
  },
  margin: { paddingHorizontal: Spacing.small1 },
});
