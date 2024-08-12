import {
  Alignment,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Position,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  winnerText: {
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansMedium,
  },
  nameText: {
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
    marginTop: Spacing.large2
  },

  imgTextContent: {
    flexDirection: FlexDirection.column,
    alignItems: Alignment.center,
    flex: Spacing.xSmall1,
  },
  doublesContainer: {
    flexDirection: FlexDirection.row,
    left: Spacing.large2
  },
  partialProfile: {
    position: Position.absolute,
  },
  circleStyle: {
    height: Dimension.xLarge3,
    width: Dimension.xLarge3
  }
});
