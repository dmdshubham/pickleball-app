import {
  Alignment,
  BorderRadius,
  Color,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { StyleSheet } from 'react-native';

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
    width: 104,
    height: 126,
    margin: Spacing.small4,
    borderRadius: BorderRadius.medium4,
    overflow: Overflow.HIDDEN,
    justifyContent: Alignment.flex_end,
  },
  textContainer: {
    padding: Spacing.small4,
    borderBottomLeftRadius: BorderRadius.medium4,
    borderBottomRightRadius: BorderRadius.medium4,
  },
  count: {
    color: Color.white,
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontLarge2,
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
