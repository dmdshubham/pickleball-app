import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  FlexDirection,
  Percentages,
  Spacing,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  cardContainer: {
    width: Percentages.hundred,
    borderRadius: BorderRadius.medium4,
    height: Dimension.dimension125,
    backgroundColor: Color.greyDark,
    overflow: Overflow.HIDDEN,
  },
  cardHeader: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    height: Dimension.medium1,
    paddingHorizontal: Spacing.large2,
  },
  headingTextWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  practiceBackground: {
    backgroundColor: Color.pink,
  },
  doublesBackground: {
    backgroundColor: Color.iris,
  },
  singlesBackground: {
    backgroundColor: Color.Aero,
  },
  drillsBackground: {
    backgroundColor: Color.americanOrange,
  },
  bottomContainer: {
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.medium1,
  },
  bottomRowContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
  },
  privateText: {
    marginTop: Spacing.small2,
  },
  textWrapper: {
    justifyContent: Alignment.center,
    width: Percentages.percent80,
    marginTop: Spacing.small4,
  },
  locationTextWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  iconContainer: {
    height: Dimension.xSmall1,
    width: Dimension.xSmall1,
    borderRadius: BorderRadius.medium2,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    padding: Spacing.small2,
    backgroundColor: Color.black,
  },
});
