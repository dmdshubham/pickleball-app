import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  Dimension,
  Position,
  Percentages,
  Height,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.small3,
    marginTop: Dimension.xxSmall3,
  },
  setLoc: {
    marginBottom: Spacing.large2,
  },
  bottom80: {
    paddingBottom: Spacing.xxxxLarge3,
  },
  bottomSpace: {
    height: Dimension.xxxLarge1,
    backgroundColor: Color.chineseBlack,
    position: Position.absolute,
    bottom: Dimension.xxxxSmall1,
    width: Percentages.percent110,
  },
  viewContainer: {
    marginTop: Spacing.large3,
    width: Percentages.hundred,
    height: Height.height1,
    backgroundColor: Color.aquaMarine1,
  },
});
