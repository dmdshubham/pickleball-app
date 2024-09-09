import { StyleSheet } from 'react-native';
import {
  Spacing,
  BorderRadius,
  Alignment,
  windowWidth,
  Color,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    width: windowWidth * 0.9,
    height: windowWidth * 0.7,
    alignSelf: Alignment.center,
    borderRadius: BorderRadius.medium4,
    overflow:'hidden',
    marginTop: Spacing.large2,
  },
  backgroundVideo: {
    height: windowWidth * 0.5,
  },
  textView: {
    backgroundColor: Color.purpleBlue,
    width: windowWidth * 0.9,
    alignSelf: Alignment.center,
    padding: Spacing.large2,
    borderBottomEndRadius: BorderRadius.medium4,
    borderBottomStartRadius: BorderRadius.medium4,
  },
});
