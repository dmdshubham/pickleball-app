import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { isiOS } from '@constants/platform';

export const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.medium2,
    paddingHorizontal: Spacing.medium2,
    backgroundColor: Color.chineseBlack,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    paddingVertical: Spacing.small4,
    marginVertical: Spacing.medium2,
    height: Spacing.xxxLarge5,
    borderRadius: Spacing.medium4,
  },
  plusLogo: {
    position: Position.absolute,
    left: Percentages.percent37,
    width: Percentages.percent35,
  },
  text: {
    marginLeft: Spacing.medium2,
    fontFamily: Fonts.workSansMedium,
    fontSize: isiOS ? FontSizes.fontSmall5 : FontSizes.fontSmall3,
    lineHeight: Spacing.large3,
  },
});
