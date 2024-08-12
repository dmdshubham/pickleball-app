import {
  Alignment,
  FlexDirection,
  Fonts,
  FontSizes,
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
  },

  imgTextContent: {
    flexDirection: FlexDirection.column,
    alignItems: Alignment.center,
  },
  doublesContainer: {
    position: 'relative',
    alignItems: 'center',
    flexDirection:'row'
  },
  partialProfile: {
    position: 'absolute',
    zIndex: -1,
  },
});
