import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  CountInt,
  Dimension,
  Flex,
  FlexDirection,
  FontWeight,
  Percentages,
  Position,
  ResizeMode,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({ 
  mainView: {
    marginHorizontal: Spacing.medium4,
  },
  cardColor: {
    backgroundColor: theme.colors.courtCardBG,
  },
  cardContainer: {
    flexDirection: FlexDirection.row,
    backgroundColor: theme.colors.courtCardBG,
  },
  statusContainer: {
    height: Spacing.large2,
    width: Spacing.large2,
    backgroundColor: Color.arcticLime,
    borderRadius: BorderRadius.large1,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  restingTxt: {
    height: Spacing.medium2,
    marginBottom: Spacing.spacing3,
    fontWeight: FontWeight.bold,
    color: Color.white,
  },

  circle: {
    width: Dimension.medium3,
    height: Dimension.medium3,
    borderRadius: BorderRadius.large4,
    borderWidth: BorderWidth.extraSmall1,
    backgroundColor: Color.lightGrey,
    alignItems: Alignment.center,
  },
  ratingContainer: {
    position: Position.absolute,
    bottom: CountInt.count5,
    right: -CountInt.count5,
  },
  image: {
    width: Percentages.hundred,
    height: Percentages.hundred,
    resizeMode: ResizeMode.cover,
    borderRadius: BorderRadius.large50,
  },
  rightContainer: {
    flex: Flex.flex1,
    gap:Spacing.small2,
    paddingLeft: Spacing.medium2,
    alignItems: Alignment.flex_start,
  },
  topContainer: {
    paddingLeft: Spacing.medium2,
    flex: Flex.flex1,
    alignItems: Alignment.flex_start,
  },
  bottomContainer: {
    paddingLeft: Spacing.medium2,
    flex: Flex.flex1,
  },
  nameContainer: {
    flex: Flex.flex1,
  },
  marginTop2: {
    marginTop: Spacing.small1,
  },
  marginTop4: {
    marginTop: Spacing.small2,
  },
  locationContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  favView: {
    height: Spacing.large3,
    width: Spacing.large3,
    borderRadius: Spacing.medium2,
    backgroundColor: Color.gray,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
});
