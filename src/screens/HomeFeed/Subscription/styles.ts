import {
  Alignment,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Position,
  Spacing,
  textDecorationLine,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';


export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
 StyleSheet.create({
  flexContainer: {
    flex: Flex.flex1,
  },
  container: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    backgroundColor: Color.greyDark,
    borderRadius: Spacing.large3,
    padding: Spacing.medium4,
    alignItems: Alignment.flex_end,
    overflow: Overflow.HIDDEN,
  },
  labelContainer: {
    backgroundColor: Color.iris,
    paddingHorizontal: Spacing.medium4,
    paddingVertical: Spacing.small5,
    position: Position.absolute,
    top: Spacing.xxSmall,
    right: Spacing.xxSmall,
    borderBottomLeftRadius: Spacing.large3,
  },
  header2: {
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
    fontFamily: Fonts.workSansSemiBold,
  },
  subContainer: {
    marginHorizontal: Spacing.large3,
    marginBottom: Spacing.medium4,
    marginTop: Spacing.large3,
  },
  weeklyText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large2,
    color: Color.white,
  },
  secondaryText: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Spacing.large2,
  },
  activeText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Spacing.large2,
    color: Color.white,
  },
  planList: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.flex_start,
    marginBottom: Spacing.small4,
    flex: Flex.flex1,
  },
  marginLeft8: { marginLeft: Spacing.small4 },
  primaryText: {
    fontSize: FontSizes.fontLarge2,
    lineHeight: FontSizes.fontLarge6,
    fontFamily: Fonts.workSansSemiBold,
  },
  introPriceText: {
    color: Color.aquaMarine1,
    textDecorationLine: textDecorationLine.lineThrough,
  },
  priceContainer: {
    width: Percentages.percent60,
    marginVertical: Spacing.small4,
  },
  loader: {
    flex: 1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  cancelSub: {
    color: Color.red,
    fontSize: FontSizes.fontSmall2,
  },
});
