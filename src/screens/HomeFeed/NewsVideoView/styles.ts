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
    alignSelf: Alignment.center,
    padding: Spacing.large2,
    borderRadius: BorderRadius.medium4,
  },
  backgroundVideo: {
    height: windowWidth * 0.5,
    width: windowWidth * 0.9,
    alignSelf: Alignment.center,
    marginTop: Spacing.large2,
    borderRadius: BorderRadius.medium4,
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
