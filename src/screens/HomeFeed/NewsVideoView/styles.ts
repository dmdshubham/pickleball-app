import { StyleSheet } from 'react-native';
import {
  Spacing,
  BorderRadius,
  Alignment,
  windowWidth,
  Color,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';

export const styles = StyleSheet.create({
  container: {
    width: windowWidth * 0.9,
    height: windowWidth * 0.7,
    alignSelf: Alignment.center,
    borderRadius: BorderRadius.medium4,
    overflow: Overflow.HIDDEN,
  },
  backgroundVideo: {
    height: windowWidth * 0.55,
  },
  textView: {
    backgroundColor: Color.purpleBlue,
    width: windowWidth * 0.9,
    justifyContent: Alignment.center,
    height: windowWidth * 0.15,
    paddingHorizontal: Spacing.large2,
  },
});
